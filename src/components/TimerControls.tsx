"use client";

import { motion } from "framer-motion";

interface TimerControlsProps {
    isRunning: boolean;
    onStart: () => void;
    onPause: () => void;
    onReset: () => void;
    onSkip?: () => void;
    disabled?: boolean;
}

export function TimerControls({
    isRunning,
    onStart,
    onPause,
    onReset,
    onSkip,
    disabled = false,
}: TimerControlsProps) {
    return (
        <div className="flex gap-3 md:gap-4 justify-center flex-wrap">
            {/* Start/Pause Button */}
            <motion.button
                onClick={isRunning ? onPause : onStart}
                disabled={disabled}
                className="cyber-button min-w-[120px]"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                {isRunning ? (
                    <span className="flex items-center justify-center gap-2">
                        <PauseIcon />
                        PAUSE
                    </span>
                ) : (
                    <span className="flex items-center justify-center gap-2">
                        <PlayIcon />
                        START
                    </span>
                )}
            </motion.button>

            {/* Reset Button */}
            <motion.button
                onClick={onReset}
                className="cyber-button min-w-[120px]"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                <span className="flex items-center justify-center gap-2">
                    <ResetIcon />
                    RESET
                </span>
            </motion.button>

            {/* Skip Button (Pomodoro only) */}
            {onSkip && (
                <motion.button
                    onClick={onSkip}
                    className="cyber-button min-w-[120px] opacity-70 hover:opacity-100"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <span className="flex items-center justify-center gap-2">
                        <SkipIcon />
                        SKIP
                    </span>
                </motion.button>
            )}
        </div>
    );
}

function PlayIcon() {
    return (
        <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="opacity-80"
        >
            <path d="M8 5.14v14.72a1 1 0 001.5.86l12-7.36a1 1 0 000-1.72l-12-7.36a1 1 0 00-1.5.86z" />
        </svg>
    );
}

function PauseIcon() {
    return (
        <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="opacity-80"
        >
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
        </svg>
    );
}

function ResetIcon() {
    return (
        <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="opacity-80"
        >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
        </svg>
    );
}

function SkipIcon() {
    return (
        <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="opacity-80"
        >
            <path d="M5 5v14l11-7z" />
            <rect x="17" y="5" width="2" height="14" />
        </svg>
    );
}
