"use client";

import { motion } from "framer-motion";

interface PomodoroToggleProps {
    isPomodoroMode: boolean;
    onToggle: () => void;
    currentPhase: "work" | "break";
    sessionsCompleted: number;
    disabled?: boolean;
}

export function PomodoroToggle({
    isPomodoroMode,
    onToggle,
    currentPhase,
    sessionsCompleted,
    disabled = false,
}: PomodoroToggleProps) {
    return (
        <div className="flex flex-col items-center gap-3">
            {/* Toggle Button */}
            <motion.button
                onClick={onToggle}
                disabled={disabled}
                className={`
          px-4 py-2 text-xs tracking-widest uppercase font-mono
          border transition-all duration-300
          ${isPomodoroMode
                        ? "bg-[var(--neon-green)] text-[var(--bg-deep-black)] border-[var(--neon-green)] font-semibold"
                        : "bg-transparent text-[var(--neon-green)] border-[var(--border-green)] hover:border-[var(--neon-green)]"
                    }
          ${disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}
        `}
                whileHover={disabled ? {} : { scale: 1.02 }}
                whileTap={disabled ? {} : { scale: 0.98 }}
            >
                <span className="flex items-center gap-2">
                    <TomatoIcon />
                    POMODORO {isPomodoroMode ? "ON" : "OFF"}
                </span>
            </motion.button>

            {/* Pomodoro Status */}
            {isPomodoroMode && (
                <motion.div
                    className="flex items-center gap-4 text-xs tracking-wider"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                >
                    {/* Current Phase */}
                    <span
                        className={`
              px-2 py-1 border uppercase
              ${currentPhase === "work"
                                ? "border-[var(--neon-green)] text-[var(--neon-green)]"
                                : "border-[var(--break-cyan)] text-[var(--break-cyan)]"
                            }
            `}
                    >
                        {currentPhase === "work" ? "⚡ WORK" : "☕ BREAK"}
                    </span>

                    {/* Sessions Counter */}
                    <span className="opacity-60">
                        {sessionsCompleted} {sessionsCompleted === 1 ? "session" : "sessions"}
                    </span>
                </motion.div>
            )}
        </div>
    );
}

function TomatoIcon() {
    return (
        <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="opacity-80"
        >
            <path d="M12 2C9.5 2 7.5 3.5 7 5.5C5 5 3 6.5 3 9c0 7 4 13 9 13s9-6 9-13c0-2.5-2-4-4-3.5C16.5 3.5 14.5 2 12 2z" />
            <path d="M12 2c0 0 1-1 3-1s2 1 2 1" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    );
}
