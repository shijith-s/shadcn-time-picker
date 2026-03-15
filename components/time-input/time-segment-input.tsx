"use client";

import React, { useEffect, useState } from "react";
import { Input } from "../ui/input";
import { cn } from "@/lib/utils";

const TYPING_INTERVAL = 2000;

export function formatTimeSegment(value: number | undefined): string {
  if (!value && value != 0) return "";
  return String(value).padStart(2, "0");
}

export interface TimeSegmentInputProps {
  value: number | undefined;
  onChange: (value: string) => void;
  max: number;
  className?: string;
  onRightFocus?: () => void;
  onLeftFocus?: () => void;
}

const TimeSegmentInput = React.forwardRef<
  HTMLInputElement,
  TimeSegmentInputProps
>(({ className, value, onChange, max, onRightFocus, onLeftFocus }, ref) => {
  const [isTypingInProgress, setIsTypingInProgress] = useState(false);

  useEffect(() => {
    if (isTypingInProgress) {
      const timer = setTimeout(() => {
        setIsTypingInProgress(false);
      }, TYPING_INTERVAL);
      return () => clearTimeout(timer);
    }
  }, [isTypingInProgress]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Tab") return;
    e.preventDefault();
    switch (e.key) {
      case "ArrowRight":
        onRightFocus?.();
        break;
      case "ArrowLeft":
        onLeftFocus?.();
        break;
      default:
        handleDigitInput(e.key);
    }
  };

  const handleDigitInput = (key: string) => {
    if (key < "0" || key > "9") {
      return;
    }
    const current = isTypingInProgress && value ? value : 0;
    let candidate = ((current % 10) * 10 + Number(key)).toString();
    if (Number(candidate) > max) {
      candidate = key;
    }
    if (isTypingInProgress) {
      setIsTypingInProgress(false);
      onRightFocus?.();
    } else {
      setIsTypingInProgress(true);
    }
    onChange(candidate);
  };
  return (
    <Input
      ref={ref}
      className={cn(
        "w-[28px] text-center font-mono px-0 text-base tabular-nums caret-transparent focus:bg-accent focus:text-accent-foreground focus:border-none focus:ring-0 focus:outline-none focus-visible:border-none focus-visible:ring-0 focus-visible:outline-none [&::-webkit-inner-spin-button]:appearance-none border-none",
        className,
      )}
      value={formatTimeSegment(value)}
      placeholder="--"
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={handleKeyDown}
      maxLength={2}
      inputMode="numeric"
    />
  );
});

TimeSegmentInput.displayName = "TimeSegmentInput";

export default TimeSegmentInput;
