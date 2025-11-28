"use client";

import { useState, useEffect, useCallback } from "react";

export default function SpeedComparison() {
  const [isRacing, setIsRacing] = useState(false);
  const [slowProgress, setSlowProgress] = useState(0);
  const [fastProgress, setFastProgress] = useState(0);
  const [slowTime, setSlowTime] = useState(0);
  const [fastTime, setFastTime] = useState(0);
  const [slowLoaded, setSlowLoaded] = useState(false);
  const [fastLoaded, setFastLoaded] = useState(false);

  const SLOW_DURATION = 20000; // 20 seconds
  const FAST_DURATION = 2600; // 2.6 seconds

  const startRace = useCallback(() => {
    setIsRacing(true);
    setSlowProgress(0);
    setFastProgress(0);
    setSlowTime(0);
    setFastTime(0);
    setSlowLoaded(false);
    setFastLoaded(false);
  }, []);

  useEffect(() => {
    if (!isRacing) return;

    const startTime = Date.now();
    let animationFrame: number;

    const animate = () => {
      const elapsed = Date.now() - startTime;

      // Update slow progress
      const slowElapsed = Math.min(elapsed, SLOW_DURATION);
      setSlowProgress((slowElapsed / SLOW_DURATION) * 100);
      setSlowTime(slowElapsed / 1000);
      if (slowElapsed >= SLOW_DURATION && !slowLoaded) {
        setSlowLoaded(true);
      }

      // Update fast progress
      const fastElapsed = Math.min(elapsed, FAST_DURATION);
      setFastProgress((fastElapsed / FAST_DURATION) * 100);
      setFastTime(fastElapsed / 1000);
      if (fastElapsed >= FAST_DURATION && !fastLoaded) {
        setFastLoaded(true);
      }

      // Continue animation until slow side completes
      if (elapsed < SLOW_DURATION) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isRacing, slowLoaded, fastLoaded]);

  // Auto-start on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      startRace();
    }, 500);
    return () => clearTimeout(timer);
  }, [startRace]);

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Race button */}
      <div className="text-center mb-4 sm:mb-6">
        <button
          onClick={startRace}
          className="px-4 sm:px-6 py-2 sm:py-3 bg-[#111] text-white font-semibold rounded-lg hover:bg-[#333] transition-colors text-sm sm:text-base"
        >
          {isRacing ? "Restart Race" : "Start Race"}
        </button>
      </div>

      {/* Side by side comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 px-2 sm:px-0">
        {/* Slow site - Left */}
        <BrowserMockup
          title="Their AI Site"
          url="yoursite.bolt.new"
          isLoading={isRacing && !slowLoaded}
          isLoaded={slowLoaded}
          progress={slowProgress}
          time={slowTime}
          variant="slow"
        />

        {/* Fast site - Right */}
        <BrowserMockup
          title="After Migration"
          url="yoursite.lightload.dev"
          isLoading={isRacing && !fastLoaded}
          isLoaded={fastLoaded}
          progress={fastProgress}
          time={fastTime}
          variant="fast"
        />
      </div>
    </div>
  );
}

interface BrowserMockupProps {
  title: string;
  url: string;
  isLoading: boolean;
  isLoaded: boolean;
  progress: number;
  time: number;
  variant: "slow" | "fast";
}

function BrowserMockup({
  title,
  url,
  isLoading,
  isLoaded,
  progress,
  time,
  variant,
}: BrowserMockupProps) {
  const accentColor = variant === "slow" ? "#DC2626" : "#00FF66";
  const bgColor = variant === "slow" ? "bg-red-50" : "bg-green-50";

  return (
    <div className="rounded-lg overflow-hidden shadow-lg border border-gray-200">
      {/* Browser chrome */}
      <div className="bg-gray-100 px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 sm:gap-3">
        {/* Traffic lights */}
        <div className="flex gap-1.5 sm:gap-2">
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-400" />
        </div>
        {/* URL bar */}
        <div className="flex-1 bg-white rounded px-2 sm:px-3 py-1 text-[10px] sm:text-xs text-gray-500 truncate">
          {url}
        </div>
      </div>

      {/* Browser content */}
      <div
        className={`relative aspect-[4/3] ${bgColor} flex items-center justify-center`}
      >
        {/* Loading state */}
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
            {/* Spinner */}
            <div
              className="w-8 h-8 sm:w-12 sm:h-12 border-4 rounded-full animate-spin mb-4"
              style={{
                borderColor: `${accentColor}20`,
                borderTopColor: accentColor,
              }}
            />

            {/* Progress bar */}
            <div className="w-3/4 h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
              <div
                className="h-full transition-all duration-100"
                style={{
                  width: `${progress}%`,
                  backgroundColor: accentColor,
                }}
              />
            </div>

            {/* Skeleton content */}
            <div className="w-full max-w-[200px] space-y-2 mt-4">
              <div
                className="h-3 sm:h-4 bg-gray-200 rounded animate-pulse"
                style={{ width: "80%" }}
              />
              <div
                className="h-2 sm:h-3 bg-gray-200 rounded animate-pulse"
                style={{ width: "60%" }}
              />
              <div
                className="h-2 sm:h-3 bg-gray-200 rounded animate-pulse"
                style={{ width: "70%" }}
              />
            </div>
          </div>
        )}

        {/* Loaded state */}
        {isLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 animate-fade-in-up">
            <div className="w-full max-w-[200px] text-center">
              {/* Fake loaded content */}
              <div
                className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-lg"
                style={{ backgroundColor: accentColor }}
              />
              <div className="h-4 sm:h-5 bg-gray-800 rounded mb-2" />
              <div className="h-2 sm:h-3 bg-gray-400 rounded mb-1" style={{ width: "80%" }} />
              <div className="h-2 sm:h-3 bg-gray-400 rounded" style={{ width: "60%" }} />
              <div
                className="mt-3 sm:mt-4 px-3 sm:px-4 py-1.5 sm:py-2 rounded text-white text-xs sm:text-sm font-medium"
                style={{ backgroundColor: accentColor }}
              >
                Get Started
              </div>
            </div>
          </div>
        )}

        {/* Initial state */}
        {!isLoading && !isLoaded && (
          <div className="text-gray-400 text-sm sm:text-base">Click &quot;Start Race&quot;</div>
        )}
      </div>

      {/* Timer footer */}
      <div
        className="px-3 sm:px-4 py-2 sm:py-3 flex items-center justify-between border-t"
        style={{ backgroundColor: isLoaded ? `${accentColor}10` : "white" }}
      >
        <span className="text-xs sm:text-sm font-medium text-gray-600">{title}</span>
        <span
          className="text-lg sm:text-2xl font-bold tabular-nums font-mono"
          style={{ color: accentColor }}
        >
          {time.toFixed(1)}s
        </span>
      </div>
    </div>
  );
}
