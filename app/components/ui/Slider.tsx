"use client";

import { useState } from "react";

interface SliderProps {
    min?: number;
    max?: number;
    step?: number;
    value?: number;
    onChange?: (value: number) => void;
    label?: string;
    className?: string;
}

const Slider = ({
    min = 0,
    max = 100,
    step = 1,
    value = 50,
    onChange,
    label,
    className = "",
}: SliderProps) => {
    const [internalValue, setInternalValue] = useState(value);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVal = Number(e.target.value);
        setInternalValue(newVal);
        onChange?.(newVal);
    };

    return (
        <div className={`flex flex-col gap-3 ${className}`}>
            <div className="flex justify-between items-center">
                {label && (
                    <label className="text-sm font-bold text-zinc-400 uppercase tracking-wider">
                        {label}
                    </label>
                )}
                <span className="text-sm font-semibold text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded">
                    {internalValue}
                </span>
            </div>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={internalValue}
                onChange={handleChange}
                className="
          w-full h-2 bg-secondary-bg rounded-lg appearance-none cursor-pointer
          accent-yellow-500 border border-border-color
          [&::-webkit-slider-runnable-track]:rounded-lg
          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:h-5
          [&::-webkit-slider-thumb]:w-5
          [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:bg-yellow-500
          [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(234,179,8,0.5)]
        "
            />
        </div>
    );
};

export default Slider;
