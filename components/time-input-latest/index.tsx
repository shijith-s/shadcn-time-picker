"use client";

import { useState, useRef } from "react";
import TimeSegmentInput from "./time-segment-input";
import { Clock } from "lucide-react";
import { PeriodInput } from "./period-input";

export interface TimeValue {
  hours: number | undefined;
  minutes: number | undefined;
}

export function parseTime(value?: string): TimeValue {
  const defaultReturnValue = { hours: undefined, minutes: undefined };
  if (!value) {
    return defaultReturnValue;
  }

  const match = value.match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return defaultReturnValue;

  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  if (hours > 23 || minutes > 59) return defaultReturnValue;

  return { hours, minutes };
}

interface TimeInputProps {
  value?: string;
  onChange?: (time: string) => void;
  format?: "12" | "24";
}

export const TimeInput = ({
  value,
  onChange,
  format = "24",
}: TimeInputProps) => {
  const [time, setTime] = useState<TimeValue>(parseTime(value));
  const [period, setPeriod] = useState<"AM" | "PM">("AM");

  const hoursRef = useRef<HTMLInputElement>(null);
  const minutesRef = useRef<HTMLInputElement>(null);
  const periodRef = useRef<HTMLInputElement>(null);

  function update(hours: number | undefined, minutes: number | undefined) {
    setTime({ hours, minutes });

    if (hours !== null && minutes !== null) {
      const formatted = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;

      onChange?.(formatted);
    }
  }

  function handleHoursChange(v: string) {
    const num = Number(v);

    if (v === "") {
      update(undefined, time.minutes);
      return;
    }
    update(num, time.minutes);
  }

  function handleMinutesChange(v: string) {
    const num = Number(v);

    if (v === "") {
      update(time.hours, undefined);
      return;
    }

    update(time.hours, num);
  }

  return (
    <div className="w-full border border-input rounded-lg flex items-center justify-between px-2">
      <div>
        <TimeSegmentInput
          value={time?.hours}
          onChange={handleHoursChange}
          max={format == "12" ? 12 : 23}
          ref={hoursRef}
          onRightFocus={() => minutesRef.current?.focus()}
        />
        <span>:</span>
        <TimeSegmentInput
          value={time?.minutes}
          onChange={handleMinutesChange}
          max={59}
          ref={minutesRef}
          onLeftFocus={() => hoursRef.current?.focus()}
          onRightFocus={() => periodRef.current?.focus()}
        />
        {format == "12" && (
          <>
            <span>:</span>
            <PeriodInput ref={periodRef} value={period} onChange={setPeriod} />
          </>
        )}
      </div>
      <Clock className="ml-2 h-4 w-4" />
    </div>
  );
};
