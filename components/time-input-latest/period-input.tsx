"use client";

import React from "react";
import { Input } from "../ui/input";
import { cn } from "@/lib/utils";

interface PeriodInputProps {
  className?: string;
  value: "AM" | "PM";
  onChange: (value: "AM" | "PM") => void;
  onRightFocus?: () => void;
  onLeftFocus?: () => void;
}

export const PeriodInput = React.forwardRef<HTMLInputElement, PeriodInputProps>(
  ({ className, value, onChange, onRightFocus, onLeftFocus }, ref) => {
    const togglePeriod = () => {
      onChange(value === "AM" ? "PM" : "AM");
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "ArrowRight") {
        onRightFocus?.();
        return;
      }
      if (e.key === "ArrowLeft") {
        onLeftFocus?.();
        return;
      }

      // Keyboard controls for toggling AM/PM
      if (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        togglePeriod();
        return;
      }

      if (e.key === "a" || e.key === "A") {
        e.preventDefault();
        if (value !== "AM") onChange("AM");
        return;
      }

      if (e.key === "p" || e.key === "P") {
        e.preventDefault();
        if (value !== "PM") onChange("PM");
        return;
      }
      e.preventDefault();
    };
    return (
      <Input
        ref={ref}
        className={cn(
          "w-[28px] text-center font-mono px-0 text-base tabular-nums caret-transparent focus:bg-accent focus:text-accent-foreground focus:border-none focus:ring-0 focus:outline-none focus-visible:border-none focus-visible:ring-0 focus-visible:outline-none [&::-webkit-inner-spin-button]:appearance-none border-none",
          className,
        )}
        defaultValue={value}
        placeholder="--"
        onKeyDown={handleKeyDown}
      />
    );
  },
);

PeriodInput.displayName = "PeriodInput";
