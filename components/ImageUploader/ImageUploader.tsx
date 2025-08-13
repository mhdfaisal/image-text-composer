"use client";

import React from "react";
import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

const ImageUploader = () => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const imageUrl = reader.result;
      console.log(imageUrl);
    };
    reader.readAsDataURL(file);
  }, []);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      "image/png": [".png"],
    },
    maxFiles: 1,
  });

  return (
    <div {...getRootProps()} className="h-full w-full">
      <input {...getInputProps()} />

      <div className="flex items-center justify-center h-full w-full bg-gray-50 border-2 border-dashed border-gray-300 hover:border-blue-400 p-4 transition-colors rounded-lg">
        <p className="text-gray-600 text-center">
          Drag & drop a PNG file here, or click to select
        </p>
      </div>
    </div>
  );
};

export default ImageUploader;
