"use client";

import { useState, useRef } from "react";

export default function FilePage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const chosen = e.target.files?.[0];
    if (!chosen) return;
    setFile(chosen);
    if (chosen.type.startsWith("image/")) {
      const url = URL.createObjectURL(chosen);
      setPreview((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
    } else {
      setPreview(null);
    }
  };

  const handleClear = () => {
    setFile(null);
    setPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="p-6 md:p-10">
      <div className="mx-auto max-w-xl">
        <h1 className="mb-2 text-3xl font-bold text-foreground">Upload Image</h1>
        <p className="mb-8 text-muted-foreground">Choose an image file to upload. No file is saved yet — frontend only.</p>

        <div className="rounded-2xl border border-border-color bg-secondary-bg p-8 transition-colors">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleChange}
            className="hidden"
            id="file-upload"
            aria-label="Upload image"
          />
          <label
            htmlFor="file-upload"
            className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border-color bg-background py-12 px-6 transition-colors hover:border-yellow-500/50 hover:bg-secondary-bg"
          >
            <svg
              className="mb-4 h-12 w-12 text-muted-foreground"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
              />
            </svg>
            <span className="text-center font-medium text-foreground">Click to upload image</span>
            <span className="mt-1 text-sm text-muted-foreground">PNG, JPG, GIF or WEBP</span>
          </label>

          {file && (
            <div className="mt-6">
              <p className="mb-2 text-sm font-medium text-muted-foreground">Selected: {file.name}</p>
              {preview && (
                <div className="relative mb-4 overflow-hidden rounded-xl border border-border-color">
                  <img
                    src={preview}
                    alt="Preview"
                    className="max-h-64 w-full object-contain bg-secondary-bg"
                  />
                </div>
              )}
              <button
                type="button"
                onClick={handleClear}
                className="rounded-lg border border-border-color bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
              >
                Clear
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
