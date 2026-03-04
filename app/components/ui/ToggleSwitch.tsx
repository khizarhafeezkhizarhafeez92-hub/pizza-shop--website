"use client";

import { useState } from "react";

interface ToggleSwitchProps {
    checked?: boolean;
    onChange?: (checked: boolean) => void;
    label?: string;
    className?: string;
}

const ToggleSwitch = ({ checked = false, onChange, label, className = "" }: ToggleSwitchProps) => {
    const handleToggle = () => {
        onChange?.(!checked);
    };

    return (
        <div className={`flex items-center gap-3 ${className}`}>
            {label && <span className="text-sm font-medium text-zinc-500 dark:text-zinc-300 transition-colors uppercase tracking-wider">{label}</span>}
            <button
                type="button"
                onClick={handleToggle}
                className={`
          relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent 
          transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black
          ${checked ? "bg-yellow-500" : "bg-zinc-300 dark:bg-zinc-700"}
        `}
            >
                <span
                    className={`
            pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 
            transition duration-200 ease-in-out
            ${checked ? "translate-x-5" : "translate-x-0"}
          `}
                />
            </button>
        </div>
    );
};

export default ToggleSwitch;
