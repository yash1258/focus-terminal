"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TimerDisplay, TimerControls, TimeInput } from "@/components";

const DEFAULT_MINUTES = 25;

export default function Home() {
  const [selectedMinutes, setSelectedMinutes] = useState(DEFAULT_MINUTES);
  const [timeRemaining, setTimeRemaining] = useState(DEFAULT_MINUTES * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<AudioContext | null>(null);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  // Handle fullscreen API
  const toggleFocusMode = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        setIsFocusMode(true);
      }).catch(() => {
        // Fallback: just toggle the UI mode without actual fullscreen
        setIsFocusMode(true);
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFocusMode(false);
      }).catch(() => {
        setIsFocusMode(false);
      });
    }
  }, []);

  // Listen for fullscreen changes (e.g., user presses Escape)
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFocusMode(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  // Keyboard shortcut: Escape to exit focus mode, F to enter
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "f" && !e.metaKey && !e.ctrlKey && e.target === document.body) {
        toggleFocusMode();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [toggleFocusMode]);

  // Play completion beep using Web Audio API
  const playCompletionSound = useCallback(() => {
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      audioRef.current = audioCtx;

      const playBeep = (time: number, frequency: number, duration: number) => {
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = "square";

        gainNode.gain.setValueAtTime(0.1, time);
        gainNode.gain.exponentialRampToValueAtTime(0.01, time + duration);

        oscillator.start(time);
        oscillator.stop(time + duration);
      };

      const now = audioCtx.currentTime;
      playBeep(now, 880, 0.15);
      playBeep(now + 0.2, 880, 0.15);
      playBeep(now + 0.4, 1100, 0.3);
    } catch {
      console.log("Audio not supported");
    }
  }, []);

  // Timer countdown effect
  useEffect(() => {
    if (isRunning && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsComplete(true);
            playCompletionSound();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, playCompletionSound]);

  const handleStart = () => {
    if (timeRemaining > 0) {
      setIsRunning(true);
      setIsComplete(false);
    }
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsComplete(false);
    setTimeRemaining(selectedMinutes * 60);
  };

  const handleSelectTime = (mins: number) => {
    setSelectedMinutes(mins);
    setTimeRemaining(mins * 60);
    setIsRunning(false);
    setIsComplete(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative">
      {/* Scanline Overlay */}
      <div className="scanlines" />

      {/* Main Content */}
      <motion.main
        className="flex flex-col items-center gap-8 md:gap-12 z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Header - Hidden in Focus Mode */}
        <AnimatePresence>
          {!isFocusMode && (
            <motion.header
              className="text-center"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <motion.h1
                className="text-2xl md:text-3xl font-bold tracking-[0.3em] uppercase neon-text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                Focus Terminal
              </motion.h1>
              <motion.p
                className="text-xs md:text-sm opacity-40 mt-2 tracking-widest"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: 0.4 }}
              >
                PRODUCTIVITY SYSTEM v2.0
              </motion.p>
            </motion.header>
          )}
        </AnimatePresence>

        {/* Timer Display */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{
            scale: isFocusMode ? 1.15 : 1,
            opacity: 1
          }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <TimerDisplay
            minutes={minutes}
            seconds={seconds}
            isComplete={isComplete}
          />
        </motion.div>

        {/* Controls */}
        <motion.div
          className="flex flex-col gap-6 md:gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {/* Timer Controls - Always visible but simplified in focus mode */}
          <TimerControls
            isRunning={isRunning}
            onStart={handleStart}
            onPause={handlePause}
            onReset={handleReset}
            disabled={timeRemaining === 0 && !isComplete}
          />

          {/* Time Input & Focus Button - Hidden in Focus Mode */}
          <AnimatePresence>
            {!isFocusMode && (
              <motion.div
                className="flex flex-col gap-6 items-center"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <TimeInput
                  selectedMinutes={selectedMinutes}
                  onSelectTime={handleSelectTime}
                  disabled={isRunning}
                />

                {/* Focus Mode Toggle */}
                <motion.button
                  onClick={toggleFocusMode}
                  className="cyber-button text-xs tracking-widest"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="flex items-center gap-2">
                    <ExpandIcon />
                    FOCUS MODE [F]
                  </span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Exit Focus Mode Button - Only in Focus Mode */}
          <AnimatePresence>
            {isFocusMode && (
              <motion.div
                className="flex justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.5 }}
              >
                <motion.button
                  onClick={toggleFocusMode}
                  className="text-xs opacity-30 hover:opacity-60 transition-opacity tracking-widest uppercase"
                  whileHover={{ scale: 1.02 }}
                >
                  [ ESC TO EXIT ]
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Footer - Hidden in Focus Mode */}
        <AnimatePresence>
          {!isFocusMode && (
            <motion.footer
              className="text-xs opacity-30 tracking-wider mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.7 }}
            >
              [ PRESS F FOR FOCUS MODE ]
            </motion.footer>
          )}
        </AnimatePresence>
      </motion.main>

      {/* Background Grid Pattern */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(var(--neon-green) 1px, transparent 1px),
            linear-gradient(90deg, var(--neon-green) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />
    </div>
  );
}

function ExpandIcon() {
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
      <path d="M8 3H5a2 2 0 0 0-2 2v3" />
      <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
      <path d="M3 16v3a2 2 0 0 0 2 2h3" />
      <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
    </svg>
  );
}
