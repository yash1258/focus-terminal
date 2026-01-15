"use client";

import { motion } from "framer-motion";

interface ProgressRingProps {
    progress: number; // 0 to 1
    size?: number;
    strokeWidth?: number;
    isBreak?: boolean;
    children?: React.ReactNode;
}

export function ProgressRing({
    progress,
    size = 320,
    strokeWidth = 4,
    isBreak = false,
    children,
}: ProgressRingProps) {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference - progress * circumference;

    const primaryColor = isBreak ? "var(--break-cyan)" : "var(--neon-green)";
    const glowColor = isBreak ? "var(--break-cyan-glow)" : "var(--neon-green-glow)";

    return (
        <div className="relative" style={{ width: size, height: size }}>
            {/* Background ring */}
            <svg
                className="absolute inset-0 -rotate-90"
                width={size}
                height={size}
            >
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="var(--border-green)"
                    strokeWidth={strokeWidth}
                    opacity={0.2}
                />
            </svg>

            {/* Progress ring */}
            <svg
                className="absolute inset-0 -rotate-90"
                width={size}
                height={size}
            >
                <motion.circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={primaryColor}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    style={{
                        filter: `drop-shadow(0 0 8px ${glowColor}) drop-shadow(0 0 16px ${glowColor})`,
                    }}
                />
            </svg>

            {/* Glow effect at progress head */}
            {progress > 0 && progress < 1 && (
                <motion.div
                    className="absolute w-3 h-3 rounded-full"
                    style={{
                        background: primaryColor,
                        boxShadow: `0 0 10px ${primaryColor}, 0 0 20px ${glowColor}`,
                        left: size / 2 - 6,
                        top: strokeWidth / 2 - 6,
                        transformOrigin: `6px ${size / 2 - strokeWidth / 2 + 6}px`,
                    }}
                    animate={{
                        rotate: progress * 360,
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                />
            )}

            {/* Content (timer) */}
            <div className="absolute inset-0 flex items-center justify-center">
                {children}
            </div>
        </div>
    );
}
