"use client";

import { useState, useRef, useEffect } from "react";

interface Option {
    label: string;
    value: string;
}

interface SelectProps {
    options: Option[];
    value?: string;
    onChange?: (value: string) => void;
    label?: string;
    placeholder?: string;
    className?: string;
}

const Select = ({
    options,
    value,
    onChange,
    label,
    placeholder = "Select an option",
    className = "",
}: SelectProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState(value);
    const containerRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find((opt) => opt.value === selectedValue);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelect = (val: string) => {
        setSelectedValue(val);
        onChange?.(val);
        setIsOpen(false);
    };

    return (
        <div className={`flex flex-col gap-1.5 ${className}`} ref={containerRef}>
            {label && (
                <label className="text-sm font-bold text-zinc-400 uppercase tracking-wider">
                    {label}
                </label>
            )}
            <div className="relative">
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className={`
            w-full rounded-xl border border-border-color bg-secondary-bg px-4 py-3 text-left
            text-foreground outline-none transition-all
            focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20
            flex items-center justify-between
          `}
                >
                    <span className={selectedOption ? "text-foreground" : "text-zinc-500"}>
                        {selectedOption ? selectedOption.label : placeholder}
                    </span>
                    <svg
                        className={`h-5 w-5 text-zinc-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                </button>

                {isOpen && (
                    <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl border border-border-color bg-secondary-bg shadow-xl backdrop-blur-md">
                        <div className="max-h-60 overflow-y-auto">
                            {options.map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => handleSelect(option.value)}
                                    className={`
                    w-full px-4 py-3 text-left text-sm transition-colors
                    hover:bg-yellow-500/10 hover:text-yellow-500
                    ${selectedValue === option.value ? "bg-yellow-500/20 text-yellow-500 font-semibold" : "text-zinc-300"}
                  `}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Select;
