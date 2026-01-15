"use client";

import { GlitchText } from "./GlitchText";

interface TimerDisplayProps {
    minutes: number;
    seconds: number;
    isComplete: boolean;
    isBreak?: boolean;
}

export function TimerDisplay({
    minutes,
    seconds,
    isComplete,
    isBreak = false,
}: TimerDisplayProps) {
    const formatDigit = (num: number, padLength: number = 2): string[] => {
        return String(num).padStart(padLength, "0").split("");
    };

    const minuteDigits = formatDigit(minutes);
    const secondDigits = formatDigit(seconds);

    const textColorClass = isBreak
        ? "text-[var(--break-cyan)]"
        : "text-[var(--neon-green)]";

    const glowStyle = isBreak
        ? {
            textShadow:
                "0 0 5px var(--break-cyan), 0 0 10px var(--break-cyan), 0 0 20px var(--break-cyan-dim), 0 0 40px var(--break-cyan-glow)",
        }
        : undefined;

    return (
        <div className="p-6 md:p-8">
            {/* Timer Display */}
            <div
                className={`
          flex items-center justify-center gap-2 md:gap-4
          font-mono text-6xl md:text-8xl font-bold tracking-wider
          crt-flicker
          ${textColorClass}
          ${isComplete ? "animate-pulse" : ""}
          ${!isBreak ? "neon-text" : ""}
        `}
                style={{ fontFamily: "var(--font-mono)", ...glowStyle }}
            >
                {/* Minutes */}
                <div className="flex">
                    {minuteDigits.map((digit, index) => (
                        <GlitchText
                            key={`min-${index}`}
                            value={digit}
                            className="min-w-[0.55em] text-center"
                        />
                    ))}
                </div>

                {/* Colon Separator */}
                <span className="opacity-80 animate-pulse">:</span>

                {/* Seconds */}
                <div className="flex">
                    {secondDigits.map((digit, index) => (
                        <GlitchText
                            key={`sec-${index}`}
                            value={digit}
                            className="min-w-[0.55em] text-center"
                        />
                    ))}
                </div>
            </div>

            {/* Status Line */}
            <div className="mt-4 text-center text-xs opacity-60 tracking-widest uppercase">
                {isComplete ? (
                    <span className="animate-pulse">
                        {isBreak ? "[ BREAK COMPLETE ]" : "[ SESSION COMPLETE ]"}
                    </span>
                ) : (
                    <span>
                        {isBreak ? "[ BREAK TIME ]" : "[ FOCUS ACTIVE ]"}
                    </span>
                )}
            </div>
        </div>
    );
}
