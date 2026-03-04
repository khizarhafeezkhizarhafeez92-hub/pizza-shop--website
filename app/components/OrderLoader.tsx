"use client";

interface OrderLoaderProps {
    text?: string;
}

export default function OrderLoader({ text = "LOADING" }: OrderLoaderProps) {
    return (
        <div className="flex h-[400px] flex-col items-center justify-center bg-transparent">
            <div className="relative flex items-center justify-center">
                {/* Segmented Ring Loader */}
                <div className="relative h-32 w-32 animate-[spin_3s_linear_infinite]">
                    {[...Array(30)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute left-1/2 top-0 h-4 w-1 -translate-x-1/2 rounded-full bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.6)]"
                            style={{
                                transformOrigin: "0 64px",
                                transform: `rotate(${i * 12}deg)`,
                                opacity: (i + 1) / 30, // Creates a trail effect
                            }}
                        />
                    ))}
                </div>

                {/* Center Text */}
                <div className="absolute flex flex-col items-center justify-center">
                    <p className="text-xs font-bold tracking-[0.2em] text-yellow-500 drop-shadow-[0_0_10px_rgba(234,179,8,0.8)]">
                        {text.toUpperCase()}
                    </p>
                </div>
            </div>
        </div>
    );
}
