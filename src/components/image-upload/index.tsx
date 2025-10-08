"use client";

import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Slider,
} from "@mui/material";
import { getCroppedImg } from "@/utils/crop-image";
import uploadToS3 from "@/utils/upload-to-s3";
import Image from "next/image";

interface ImageCropUploadProps {
  label?: string;
  onUploadComplete: (url: string) => void;
  hidePreview?: boolean;
}

interface CropState {
  crop: { x: number; y: number };
  zoom: number;
  imageSrc: string | null;
  croppedAreaPixels: any;
  previewUrl: string | null;
  open: boolean;
}

const initialState: CropState = {
  crop: { x: 0, y: 0 },
  zoom: 1,
  imageSrc: null,
  croppedAreaPixels: null,
  previewUrl: null,
  open: false,
};

const ImageCropUpload: React.FC<ImageCropUploadProps> = ({
  label = "Upload Image",
  onUploadComplete,
  hidePreview = false,
}) => {
  const [state, setState] = useState<CropState>(initialState);

  const onCropComplete = useCallback((_: any, croppedAreaPixels: any) => {
    setState((prev) => ({ ...prev, croppedAreaPixels }));
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setState((prev) => ({
        ...prev,
        imageSrc: reader.result as string,
        open: true,
        zoom: 1,
        crop: { x: 0, y: 0 },
        croppedAreaPixels: null,
      }));
    };
    reader.readAsDataURL(file);

    // Reset so the same file triggers onChange again
    e.target.value = "";
  };

  const handleUpload = async () => {
    const { imageSrc, croppedAreaPixels } = state;
    if (!imageSrc || !croppedAreaPixels) return;

    const croppedBlob = await getCroppedImg(imageSrc, croppedAreaPixels);
    const croppedFile = new File([croppedBlob], "cropped-image.png", {
      type: croppedBlob.type,
      lastModified: Date.now(),
    });

    const s3Url = await uploadToS3(croppedFile);
    onUploadComplete(s3Url);
    setState((prev) => ({
      ...prev,
      previewUrl: s3Url,
      open: false,
      imageSrc: null,
    }));
  };

  const handleClose = () => {
    setState((prev) => ({
      ...prev,
      open: false,
      imageSrc: null,
      croppedAreaPixels: null,
      crop: { x: 0, y: 0 },
      zoom: 1,
    }));
  };

  return (
    <div className="space-y-4">
      <Button
        variant="text"
        className="text-black"
        sx={{ color: "gray" }}
        fullWidth
        component="label"
      >
        {label}
        <input
          hidden
          accept="image/*"
          type="file"
          onChange={handleFileChange}
        />
      </Button>

      {state.previewUrl && !hidePreview && (
        <div>
          <p className="text-sm text-gray-600">Preview:</p>
          <Image
            src={state.previewUrl}
            alt="Preview"
            height={32}
            width={32}
            className="mt-2 w-32 h-32 rounded-full shadow object-cover"
          />
        </div>
      )}

      <Dialog open={state.open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Crop Image</DialogTitle>
        <DialogContent>
          <div className="relative w-full h-[300px] bg-gray-200">
            {state.imageSrc && (
              <Cropper
                image={state.imageSrc}
                crop={state.crop}
                zoom={state.zoom}
                aspect={1}
                onCropChange={(crop) => setState((prev) => ({ ...prev, crop }))}
                onCropComplete={onCropComplete}
                onZoomChange={(zoom) => setState((prev) => ({ ...prev, zoom }))}
              />
            )}
          </div>
          <Slider
            value={state.zoom}
            min={1}
            max={3}
            step={0.1}
            onChange={(_, value) =>
              setState((prev) => ({ ...prev, zoom: value as number }))
            }
            className="mt-4"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleUpload}>
            Upload
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default ImageCropUpload;
