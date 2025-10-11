"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface ModalProps {
  title: string;
  description?: string;
  features?: string[];
  imageSrc?: string;
  primaryAction?: { label: string; href: string };
  secondaryAction?: { label: string };
}

export default function Modal({
  title,
  description,
  features,
  imageSrc,
  primaryAction,
  secondaryAction,
}: ModalProps) {
  const [open, setOpen] = useState(true); // by default modal open

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={() => setOpen(false)}
      />

      {/* Modal box */}
      <div className="relative bg-white rounded-2xl shadow-xl p-6 max-w-3xl w-full flex flex-col md:flex-row gap-6 z-10">
        {/* Left content */}
        <div className="flex-1">
          <h2 className="text-2xl font-semibold mb-2">{title}</h2>
          {description && <p className="text-gray-600 mb-4">{description}</p>}

          {features && (
            <ul className="space-y-2 mb-6 text-gray-700">
              {features.map((f, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span>✔️</span> {f}
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-center gap-4">
            {primaryAction && (
              <Link
                href={primaryAction.href}
                className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-md"
              >
                {primaryAction.label}
              </Link>
            )}
            {secondaryAction && (
              <button
                onClick={() => setOpen(false)}
                className="text-gray-600 hover:underline"
              >
                {secondaryAction.label}
              </button>
            )}
          </div>
        </div>

        {/* Right side image */}
        {imageSrc && (
          <div className="flex-1 flex items-center justify-center">
            <Image
              src={imageSrc}
              alt={title}
              className="max-h-60 object-contain"
              width={600}
              height={600}
            />
          </div>
        )}
      </div>
    </div>
  );
}
