"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface TimeInputProps {
    selectedMinutes: number;
    onSelectTime: (minutes: number) => void;
    disabled?: boolean;
}

const PRESETS = [
    { label: "5m", minutes: 5 },
    { label: "15m", minutes: 15 },
    { label: "25m", minutes: 25 },
    { label: "45m", minutes: 45 },
    { label: "60m", minutes: 60 },
];

export function TimeInput({
    selectedMinutes,
    onSelectTime,
    disabled = false,
}: TimeInputProps) {
    const [showCustom, setShowCustom] = useState(false);
    const [customValue, setCustomValue] = useState("");

    const handleCustomSubmit = () => {
        const mins = parseInt(customValue, 10);
        if (mins > 0 && mins <= 999) {
            onSelectTime(mins);
            setShowCustom(false);
            setCustomValue("");
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            handleCustomSubmit();
        } else if (e.key === "Escape") {
            setShowCustom(false);
            setCustomValue("");
        }
    };

    const isCustomSelected = !PRESETS.some((p) => p.minutes === selectedMinutes);

    return (
        <div className="flex flex-col gap-4 items-center">
            <span className="text-xs uppercase tracking-widest opacity-50">
                [ SELECT DURATION ]
            </span>

            <div className="flex gap-2 md:gap-3 flex-wrap justify-center">
                {PRESETS.map((preset) => (
                    <motion.button
                        key={preset.minutes}
                        onClick={() => onSelectTime(preset.minutes)}
                        disabled={disabled}
                        className={`
              preset-button
              ${selectedMinutes === preset.minutes ? "active" : ""}
            `}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {preset.label}
                    </motion.button>
                ))}

                {/* Custom Timer Button */}
                {!showCustom ? (
                    <motion.button
                        onClick={() => setShowCustom(true)}
                        disabled={disabled}
                        className={`preset-button ${isCustomSelected ? "active" : ""}`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {isCustomSelected ? `${selectedMinutes}m` : "⌨ CUSTOM"}
                    </motion.button>
                ) : (
                    <motion.div
                        className="flex items-center gap-1"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        <input
                            type="number"
                            min="1"
                            max="999"
                            value={customValue}
                            onChange={(e) => setCustomValue(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="min"
                            autoFocus
                            disabled={disabled}
                            className="
                w-16 px-2 py-1.5 text-center text-sm
                bg-transparent border border-[var(--border-green)]
                text-[var(--neon-green)] font-mono
                focus:outline-none focus:border-[var(--neon-green)]
                focus:shadow-[0_0_10px_var(--neon-green-glow)]
                placeholder:text-[var(--text-muted)]
              "
                        />
                        <motion.button
                            onClick={handleCustomSubmit}
                            className="preset-button px-2"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            ✓
                        </motion.button>
                        <motion.button
                            onClick={() => {
                                setShowCustom(false);
                                setCustomValue("");
                            }}
                            className="preset-button px-2 opacity-60"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            ✕
                        </motion.button>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
