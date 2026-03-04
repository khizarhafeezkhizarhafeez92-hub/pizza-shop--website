"use client";

import { forwardRef } from "react";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    className?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ label, error, className = "", ...props }, ref) => {
        return (
            <div className="flex flex-col gap-1.5 w-full">
                {label && (
                    <label className="text-sm font-bold text-zinc-400 uppercase tracking-wider">
                        {label}
                    </label>
                )}
                <textarea
                    ref={ref}
                    className={`
            w-full rounded-xl border border-border-color bg-secondary-bg px-4 py-3
            text-foreground outline-none transition-all min-h-[120px]
            placeholder:text-zinc-500
            focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20
            disabled:cursor-not-allowed disabled:opacity-50
            ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}
            ${className}
          `}
                    {...props}
                />
                {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
            </div>
        );
    }
);

Textarea.displayName = "Textarea";

export default Textarea;
