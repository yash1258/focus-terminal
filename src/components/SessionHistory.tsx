"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export interface Session {
    id: string;
    type: "work" | "break";
    duration: number; // in minutes
    completedAt: string; // ISO date string
}

interface SessionHistoryProps {
    sessions: Session[];
    onClear: () => void;
}

export function SessionHistory({ sessions, onClear }: SessionHistoryProps) {
    // Use state to avoid hydration mismatch with Date operations
    const [todayString, setTodayString] = useState<string | null>(null);

    useEffect(() => {
        setTodayString(new Date().toDateString());
    }, []);

    // Don't render until client-side to avoid hydration mismatch
    if (!todayString) {
        return (
            <div className="text-center text-xs opacity-40 tracking-wider py-4">
                [ LOADING... ]
            </div>
        );
    }

    const todaySessions = sessions.filter((s) => {
        return new Date(s.completedAt).toDateString() === todayString;
    });

    const totalWorkMinutes = todaySessions
        .filter((s) => s.type === "work")
        .reduce((acc, s) => acc + s.duration, 0);

    const totalBreakMinutes = todaySessions
        .filter((s) => s.type === "break")
        .reduce((acc, s) => acc + s.duration, 0);

    const workSessions = todaySessions.filter((s) => s.type === "work").length;

    if (sessions.length === 0) {
        return (
            <div className="text-center text-xs opacity-40 tracking-wider py-4">
                [ NO SESSIONS RECORDED ]
            </div>
        );
    }

    // Format time on client only to avoid locale mismatch
    const formatTime = (isoString: string) => {
        try {
            return new Date(isoString).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
            });
        } catch {
            return "--:--";
        }
    };

    return (
        <motion.div
            className="w-full max-w-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            {/* Stats Header */}
            <div className="terminal-frame p-4 mb-4">
                <div className="terminal-header -mx-4 -mt-4 mb-4 px-4 py-2 text-[10px]">
                    TODAY&apos;S STATS
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                        <div className="text-2xl font-bold neon-text">{workSessions}</div>
                        <div className="text-[10px] opacity-50 tracking-wider">SESSIONS</div>
                    </div>
                    <div>
                        <div className="text-2xl font-bold neon-text">{totalWorkMinutes}</div>
                        <div className="text-[10px] opacity-50 tracking-wider">WORK MIN</div>
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-[var(--break-cyan)]">{totalBreakMinutes}</div>
                        <div className="text-[10px] opacity-50 tracking-wider">BREAK MIN</div>
                    </div>
                </div>
            </div>

            {/* Recent Sessions */}
            <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-thin">
                {todaySessions.slice(-5).reverse().map((session) => (
                    <motion.div
                        key={session.id}
                        className={`
              flex items-center justify-between px-3 py-2 text-xs
              border-l-2
              ${session.type === "work"
                                ? "border-l-[var(--neon-green)] bg-[var(--neon-green)]/5"
                                : "border-l-[var(--break-cyan)] bg-[var(--break-cyan)]/5"
                            }
            `}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <span className="opacity-60">
                            {session.type === "work" ? "⚡" : "☕"} {session.duration}m {session.type}
                        </span>
                        <span className="opacity-40 text-[10px]">
                            {formatTime(session.completedAt)}
                        </span>
                    </motion.div>
                ))}
            </div>

            {/* Clear Button */}
            <motion.button
                onClick={onClear}
                className="w-full mt-4 py-2 text-[10px] opacity-40 hover:opacity-70 tracking-widest transition-opacity"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
            >
                [ CLEAR HISTORY ]
            </motion.button>
        </motion.div>
    );
}
