"use client";

import React from "react";
import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useCanvasStore } from "@/stores/canvasStore";

const ImageUploader = () => {
  const { setBackgroundImage, backgroundImage } = useCanvasStore();
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        const imageUrl = reader.result;
        setBackgroundImage(imageUrl as string);
      };
      reader.readAsDataURL(file);
    },
    [setBackgroundImage]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      "image/png": [".png"],
    },
    maxFiles: 1,
    noClick: !!backgroundImage,
    noKeyboard: !!backgroundImage,
  });

  return (
    <div {...getRootProps()} className="h-full w-full">
      <input {...getInputProps()} />

      <div className="flex items-center justify-center h-full w-full bg-gray-50 border-2 border-dashed border-gray-300 hover:border-blue-400 p-4 transition-colors rounded-lg">
        <div className="text-gray-600 text-center">
          {backgroundImage
            ? "Drag & drop a PNG file here, or click to select"
            : "Drag & drop a PNG file here, or click to select"}
          {backgroundImage && (
            <div className="flex items-center justify-center h-full w-full bg-gray-50 border-2 border-dashed border-gray-300 hover:border-blue-400 p-4 transition-colors rounded-lg">
              <img src={backgroundImage} alt="background" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageUploader;
