"use client";

import { forwardRef } from "react";

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    className?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
    ({ label, className = "", ...props }, ref) => {
        return (
            <label className={`flex items-center gap-3 cursor-pointer group ${className}`}>
                <div className="relative flex items-center justify-center">
                    <input
                        type="checkbox"
                        ref={ref}
                        className="peer sr-only"
                        {...props}
                    />
                    <div className={`
            h-6 w-6 rounded-lg border-2 border-border-color bg-secondary-bg transition-all
            peer-checked:bg-yellow-500 peer-checked:border-yellow-500
            group-hover:border-yellow-500/50
          `} />
                    <svg
                        className="absolute h-4 w-4 text-black opacity-0 transition-opacity peer-checked:opacity-100"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                {label && <span className="text-sm font-medium text-zinc-300 group-hover:text-foreground transition-colors">{label}</span>}
            </label>
        );
    }
);

Checkbox.displayName = "Checkbox";

export default Checkbox;
