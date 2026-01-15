"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TimerDisplay,
  TimerControls,
  TimeInput,
  ProgressRing,
  PomodoroToggle,
  SessionHistory,
  Session,
} from "@/components";

const DEFAULT_WORK_MINUTES = 25;
const DEFAULT_BREAK_MINUTES = 5;
const LONG_BREAK_MINUTES = 15;
const SESSIONS_BEFORE_LONG_BREAK = 4;

// Local storage keys
const STORAGE_KEYS = {
  SESSIONS: "focus-terminal-sessions",
  SETTINGS: "focus-terminal-settings",
};

export default function Home() {
  // Timer state
  const [selectedMinutes, setSelectedMinutes] = useState(DEFAULT_WORK_MINUTES);
  const [timeRemaining, setTimeRemaining] = useState(DEFAULT_WORK_MINUTES * 60);
  const [totalTime, setTotalTime] = useState(DEFAULT_WORK_MINUTES * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);

  // Pomodoro state
  const [isPomodoroMode, setIsPomodoroMode] = useState(false);
  const [currentPhase, setCurrentPhase] = useState<"work" | "break">("work");
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [sessions, setSessions] = useState<Session[]>([]);

  // Refs
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<AudioContext | null>(null);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const progress = totalTime > 0 ? 1 - timeRemaining / totalTime : 0;

  // Load sessions from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.SESSIONS);
    if (stored) {
      try {
        setSessions(JSON.parse(stored));
      } catch {
        console.error("Failed to parse stored sessions");
      }
    }
  }, []);

  // Save sessions to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
  }, [sessions]);

  // Request notification permission on mount
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  // Handle fullscreen API
  const toggleFocusMode = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        setIsFocusMode(true);
      }).catch(() => {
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

  // Listen for fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFocusMode(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target !== document.body) return;
      if (e.metaKey || e.ctrlKey) return;

      switch (e.key.toLowerCase()) {
        case "f":
          toggleFocusMode();
          break;
        case " ":
          e.preventDefault();
          if (isRunning) {
            handlePause();
          } else if (timeRemaining > 0) {
            handleStart();
          }
          break;
        case "r":
          handleReset();
          break;
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [toggleFocusMode, isRunning, timeRemaining]);

  // Send desktop notification
  const sendNotification = useCallback((title: string, body: string) => {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(title, {
        body,
        icon: "/favicon.ico",
        badge: "/favicon.ico",
      });
    }
  }, []);

  // Play completion beep
  const playCompletionSound = useCallback((isBreakSound: boolean = false) => {
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      audioRef.current = audioCtx;

      const playBeep = (time: number, frequency: number, duration: number) => {
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = isBreakSound ? "sine" : "square";

        gainNode.gain.setValueAtTime(0.1, time);
        gainNode.gain.exponentialRampToValueAtTime(0.01, time + duration);

        oscillator.start(time);
        oscillator.stop(time + duration);
      };

      const now = audioCtx.currentTime;
      if (isBreakSound) {
        // Softer, lower tone for break end
        playBeep(now, 440, 0.2);
        playBeep(now + 0.25, 523, 0.2);
      } else {
        // Energetic tone for work end
        playBeep(now, 880, 0.15);
        playBeep(now + 0.2, 880, 0.15);
        playBeep(now + 0.4, 1100, 0.3);
      }
    } catch {
      console.log("Audio not supported");
    }
  }, []);

  // Record completed session
  const recordSession = useCallback((type: "work" | "break", duration: number) => {
    const newSession: Session = {
      id: Date.now().toString(),
      type,
      duration,
      completedAt: new Date().toISOString(),
    };
    setSessions((prev) => [...prev, newSession]);
  }, []);

  // Handle phase completion in Pomodoro mode
  const handlePhaseComplete = useCallback(() => {
    if (currentPhase === "work") {
      // Work session completed
      const newSessionsCompleted = sessionsCompleted + 1;
      setSessionsCompleted(newSessionsCompleted);
      recordSession("work", selectedMinutes);

      // Determine break duration
      const isLongBreak = newSessionsCompleted % SESSIONS_BEFORE_LONG_BREAK === 0;
      const breakDuration = isLongBreak ? LONG_BREAK_MINUTES : DEFAULT_BREAK_MINUTES;

      setCurrentPhase("break");
      setTimeRemaining(breakDuration * 60);
      setTotalTime(breakDuration * 60);
      setSelectedMinutes(breakDuration);

      sendNotification(
        "🎉 Work Session Complete!",
        `Great job! Take a ${breakDuration} minute break.`
      );
      playCompletionSound(false);
    } else {
      // Break completed
      recordSession("break", selectedMinutes);

      setCurrentPhase("work");
      setTimeRemaining(DEFAULT_WORK_MINUTES * 60);
      setTotalTime(DEFAULT_WORK_MINUTES * 60);
      setSelectedMinutes(DEFAULT_WORK_MINUTES);

      sendNotification(
        "⚡ Break Over!",
        "Time to focus. Let's get back to work!"
      );
      playCompletionSound(true);
    }
  }, [currentPhase, sessionsCompleted, selectedMinutes, sendNotification, playCompletionSound, recordSession]);

  // Timer countdown effect
  useEffect(() => {
    if (isRunning && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsComplete(true);

            if (isPomodoroMode) {
              // Auto-advance to next phase
              setTimeout(() => {
                handlePhaseComplete();
                setIsComplete(false);
                setIsRunning(true); // Auto-start next phase
              }, 2000);
            } else {
              playCompletionSound();
              sendNotification("⏰ Timer Complete!", "Your focus session has ended.");
              recordSession("work", selectedMinutes);
            }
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
  }, [isRunning, isPomodoroMode, handlePhaseComplete, playCompletionSound, sendNotification, recordSession, selectedMinutes]);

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
    setTotalTime(selectedMinutes * 60);
  };

  const handleSelectTime = (mins: number) => {
    setSelectedMinutes(mins);
    setTimeRemaining(mins * 60);
    setTotalTime(mins * 60);
    setIsRunning(false);
    setIsComplete(false);
  };

  const handleTogglePomodoro = () => {
    const newMode = !isPomodoroMode;
    setIsPomodoroMode(newMode);

    if (newMode) {
      // Entering Pomodoro mode
      setCurrentPhase("work");
      setSelectedMinutes(DEFAULT_WORK_MINUTES);
      setTimeRemaining(DEFAULT_WORK_MINUTES * 60);
      setTotalTime(DEFAULT_WORK_MINUTES * 60);
      setSessionsCompleted(0);
    }

    setIsRunning(false);
    setIsComplete(false);
  };

  const handleClearHistory = () => {
    setSessions([]);
  };

  const handleSkipPhase = () => {
    if (isPomodoroMode) {
      setIsRunning(false);
      handlePhaseComplete();
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative">
      {/* Scanline Overlay */}
      <div className="scanlines" />

      {/* Main Content */}
      <motion.main
        className="flex flex-col items-center gap-6 md:gap-10 z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Header */}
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
                className={`text-2xl md:text-3xl font-bold tracking-[0.3em] uppercase ${currentPhase === "break" && isPomodoroMode ? "text-[var(--break-cyan)]" : "neon-text"
                  }`}
                style={currentPhase === "break" && isPomodoroMode ? {
                  textShadow: "0 0 5px var(--break-cyan), 0 0 10px var(--break-cyan), 0 0 20px var(--break-cyan-dim)"
                } : undefined}
              >
                Focus Terminal
              </motion.h1>
              <motion.p
                className="text-xs md:text-sm opacity-40 mt-2 tracking-widest"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
              >
                {isPomodoroMode ? "POMODORO MODE" : "PRODUCTIVITY SYSTEM v3.0"}
              </motion.p>
            </motion.header>
          )}
        </AnimatePresence>

        {/* Timer with Progress Ring */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{
            scale: isFocusMode ? 1.15 : 1,
            opacity: 1
          }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <ProgressRing
            progress={progress}
            size={isFocusMode ? 380 : 320}
            strokeWidth={4}
            isBreak={currentPhase === "break" && isPomodoroMode}
          >
            <TimerDisplay
              minutes={minutes}
              seconds={seconds}
              isComplete={isComplete}
              isBreak={currentPhase === "break" && isPomodoroMode}
            />
          </ProgressRing>
        </motion.div>

        {/* Controls */}
        <motion.div
          className="flex flex-col gap-5 md:gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <TimerControls
            isRunning={isRunning}
            onStart={handleStart}
            onPause={handlePause}
            onReset={handleReset}
            onSkip={isPomodoroMode ? handleSkipPhase : undefined}
            disabled={timeRemaining === 0 && !isComplete}
          />

          {/* Time Input, Pomodoro Toggle & Focus Button */}
          <AnimatePresence>
            {!isFocusMode && (
              <motion.div
                className="flex flex-col gap-5 items-center"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Pomodoro Toggle */}
                <PomodoroToggle
                  isPomodoroMode={isPomodoroMode}
                  onToggle={handleTogglePomodoro}
                  currentPhase={currentPhase}
                  sessionsCompleted={sessionsCompleted}
                  disabled={isRunning}
                />

                {/* Time Input (hidden in Pomodoro mode) */}
                {!isPomodoroMode && (
                  <TimeInput
                    selectedMinutes={selectedMinutes}
                    onSelectTime={handleSelectTime}
                    disabled={isRunning}
                  />
                )}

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

                {/* Session History */}
                {sessions.length > 0 && (
                  <div className="mt-4">
                    <SessionHistory sessions={sessions} onClear={handleClearHistory} />
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Exit Focus Mode */}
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

        {/* Footer */}
        <AnimatePresence>
          {!isFocusMode && (
            <motion.footer
              className="text-xs opacity-30 tracking-wider mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
            >
              [ SPACE: START/PAUSE • R: RESET • F: FOCUS ]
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
