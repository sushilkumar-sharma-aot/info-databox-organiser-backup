"use client";

import { CircularProgress, ButtonProps } from "@mui/material";
import React from "react";

interface LoadingButtonProps extends ButtonProps {
  loading?: boolean;
  children: React.ReactNode;
}

const LoadingButton: React.FC<LoadingButtonProps> = ({
  loading = false,
  children,
  ...props
}) => {
  return (
    <button
      {...props}
      disabled={loading || props.disabled}
      className={`w-full ${
        props.disabled ? "bg-gray-300" : "bg-black"
      } text-white cursor-pointer rounded-full p-3`}
    >
      {loading ? (
        <CircularProgress size={18} sx={{ color: "white" }} />
      ) : (
        children
      )}
    </button>
  );
};

export default LoadingButton;
