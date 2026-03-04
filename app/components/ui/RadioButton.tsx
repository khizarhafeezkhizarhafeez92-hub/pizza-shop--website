"use client";

import { forwardRef } from "react";

interface RadioButtonProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    className?: string;
}

const RadioButton = forwardRef<HTMLInputElement, RadioButtonProps>(
    ({ label, className = "", ...props }, ref) => {
        return (
            <label className={`flex items-center gap-3 cursor-pointer group ${className}`}>
                <div className="relative flex items-center justify-center">
                    <input
                        type="radio"
                        ref={ref}
                        className="peer sr-only"
                        {...props}
                    />
                    <div className={`
            h-6 w-6 rounded-full border-2 border-border-color bg-secondary-bg transition-all
            peer-checked:border-yellow-500
            group-hover:border-yellow-500/50
          `} />
                    <div className="absolute h-3 w-3 rounded-full bg-yellow-500 opacity-0 transition-opacity peer-checked:opacity-100" />
                </div>
                {label && <span className="text-sm font-medium text-zinc-300 group-hover:text-foreground transition-colors">{label}</span>}
            </label>
        );
    }
);

RadioButton.displayName = "RadioButton";

export default RadioButton;
