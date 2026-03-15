"use client";

import * as React from "react";
import { Clock } from "lucide-react";
import { TimeSegmentInput } from "./time-segment-input";

interface TimeInputProps {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
  showSeconds?: boolean;
}

export function TimeInput({
  date,
  setDate,
  showSeconds = false,
}: TimeInputProps) {
  const minuteRef = React.useRef<HTMLInputElement>(null);
  const hourRef = React.useRef<HTMLInputElement>(null);
  const secondRef = React.useRef<HTMLInputElement>(null);

  return (
    <div className="flex items-center justify-between gap-2 rounded-lg border border-input px-2 shadow-md">
      <div className="flex items-center justify-center">
        <TimeSegmentInput
          picker="hours"
          date={date}
          setDate={setDate}
          ref={hourRef}
          onRightFocus={() => minuteRef.current?.focus()}
        />
        <span className="mx-1">:</span>
        <TimeSegmentInput
          picker="minutes"
          date={date}
          setDate={setDate}
          ref={minuteRef}
          onLeftFocus={() => hourRef.current?.focus()}
          onRightFocus={() => secondRef.current?.focus()}
        />
        {showSeconds && (
          <>
            <span className="mx-1">:</span>
            <TimeSegmentInput
              picker="seconds"
              date={date}
              setDate={setDate}
              ref={secondRef}
              onLeftFocus={() => minuteRef.current?.focus()}
            />
          </>
        )}
      </div>
      <Clock className="ml-2 h-4 w-4" />
    </div>
  );
}
