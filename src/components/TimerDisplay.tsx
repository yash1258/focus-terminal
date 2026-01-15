"use client";

import { GlitchText } from "./GlitchText";

interface TimerDisplayProps {
    minutes: number;
    seconds: number;
    isComplete: boolean;
}

export function TimerDisplay({ minutes, seconds, isComplete }: TimerDisplayProps) {
    const formatDigit = (num: number, padLength: number = 2): string[] => {
        return String(num).padStart(padLength, "0").split("");
    };

    const minuteDigits = formatDigit(minutes);
    const secondDigits = formatDigit(seconds);

    return (
        <div className="terminal-frame p-8 md:p-12">
            {/* Terminal Header */}
            <div className="terminal-header flex items-center gap-3 -mx-8 md:-mx-12 -mt-8 md:-mt-12 mb-8">
                <div className="flex gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/60" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                    <span className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="text-[var(--neon-green)] opacity-60">
                    focus://terminal
                </span>
            </div>

            {/* Timer Display */}
            <div
                className={`
          flex items-center justify-center gap-2 md:gap-4
          font-mono text-7xl md:text-9xl font-bold tracking-wider
          neon-text crt-flicker
          ${isComplete ? "animate-pulse text-red-500" : ""}
        `}
                style={{ fontFamily: "var(--font-mono)" }}
            >
                {/* Minutes */}
                <div className="flex">
                    {minuteDigits.map((digit, index) => (
                        <GlitchText
                            key={`min-${index}`}
                            value={digit}
                            className="min-w-[0.6em] text-center"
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
                            className="min-w-[0.6em] text-center"
                        />
                    ))}
                </div>
            </div>

            {/* Status Line */}
            <div className="mt-8 text-center text-sm opacity-60 tracking-widest uppercase">
                {isComplete ? (
                    <span className="text-red-400 animate-pulse">[ SESSION COMPLETE ]</span>
                ) : (
                    <span>[ FOCUS MODE ACTIVE ]</span>
                )}
            </div>
        </div>
    );
}
