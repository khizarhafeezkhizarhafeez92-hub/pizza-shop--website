"use client";

import { useState, useRef } from "react";

interface FileUploadProps {
    label?: string;
    accept?: string;
    multiple?: boolean;
    onFilesSelected?: (files: FileList | null) => void;
    className?: string;
}

const FileUpload = ({
    label,
    accept,
    multiple = false,
    onFilesSelected,
    className = "",
}: FileUploadProps) => {
    const [fileName, setFileName] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            setFileName(files.length > 1 ? `${files.length} files selected` : files[0].name);
        } else {
            setFileName(null);
        }
        onFilesSelected?.(files);
    };

    return (
        <div className={`flex flex-col gap-1.5 ${className}`}>
            {label && (
                <label className="text-sm font-bold text-zinc-400 uppercase tracking-wider">
                    {label}
                </label>
            )}
            <div
                onClick={() => inputRef.current?.click()}
                className="
          group relative flex flex-col items-center justify-center w-full min-h-[140px]
          rounded-2xl border-2 border-dashed border-border-color bg-secondary-bg/30
          hover:border-yellow-500/50 hover:bg-secondary-bg transition-all cursor-pointer
          px-6 py-4 text-center
        "
            >
                <input
                    type="file"
                    ref={inputRef}
                    accept={accept}
                    multiple={multiple}
                    onChange={handleFileChange}
                    className="sr-only"
                />
                <div className="mb-3 rounded-full bg-yellow-500/10 p-3 text-yellow-500 group-hover:scale-110 transition-transform">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                </div>
                <p className="text-sm font-medium text-foreground">
                    {fileName || "Click to upload or drag and drop"}
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                    {accept ? `Accepted formats: ${accept}` : "Any file format supported"}
                </p>
            </div>
        </div>
    );
};

export default FileUpload;
