"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface GlitchTextProps {
    value: string;
    className?: string;
}

export function GlitchText({ value, className = "" }: GlitchTextProps) {
    const [isGlitching, setIsGlitching] = useState(false);
    const [prevValue, setPrevValue] = useState(value);

    useEffect(() => {
        if (value !== prevValue) {
            setIsGlitching(true);
            setPrevValue(value);

            const timeout = setTimeout(() => {
                setIsGlitching(false);
            }, 300);

            return () => clearTimeout(timeout);
        }
    }, [value, prevValue]);

    return (
        <AnimatePresence mode="wait">
            <motion.span
                key={value}
                className={`inline-block ${className} ${isGlitching ? "glitch-active" : ""}`}
                initial={{
                    opacity: 0.8,
                    x: Math.random() > 0.5 ? -2 : 2,
                    filter: "blur(2px)"
                }}
                animate={{
                    opacity: 1,
                    x: 0,
                    filter: "blur(0px)"
                }}
                exit={{
                    opacity: 0.8,
                    x: Math.random() > 0.5 ? 2 : -2,
                    filter: "blur(1px)"
                }}
                transition={{
                    duration: 0.15,
                    ease: "easeOut"
                }}
            >
                {value}
            </motion.span>
        </AnimatePresence>
    );
}
