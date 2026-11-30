"use client";

import { useEffect, useState } from "react";

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isOut, setIsOut] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let current = 0;
    const timer = setInterval(() => {
      current += Math.random() * 28 + 14;
      if (current >= 100) {
        current = 100;
        clearInterval(timer);
        setProgress(100);
        setTimeout(() => {
          setIsOut(true);
          onComplete();
          setTimeout(() => setHidden(true), 950);
        }, 150);
      } else {
        setProgress(Math.floor(current));
      }
    }, 60);

    return () => clearInterval(timer);
  }, [onComplete]);

  if (hidden) return null;

  return (
    <div className={`preloader${isOut ? " out" : ""}`} id="preloader">
      <div className="preloader-content">
        <div className="preloader-meta">// SYSTEM READY — TELEMETRY 2026</div>
        <div className="preloader-name">
          {"JEREMIA".split("").map((char, idx) => (
            <span key={idx}>{char}</span>
          ))}
        </div>
        <div className="preloader-line">
          <div
            className="preloader-fill"
            id="preloader-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="preloader-bottom-row">
          <span className="preloader-label">INITIALIZING</span>
          <span className="preloader-count" id="preloader-count">
            {progress === 100 ? "100" : String(progress).padStart(2, "0")}
          </span>
          <span className="preloader-unit">%</span>
        </div>
      </div>
    </div>
  );
}
