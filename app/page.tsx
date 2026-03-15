"use client";

import { TimeInput } from "@/components/time-input";
import { useState } from "react";

export default function Home() {
  const [time, setTime] = useState("");
  const [time12, setTime12] = useState("");

  return (
    <div className="flex flex-col gap-4 items-center justify-center h-screen">
      <div className="w-full max-w-xs p-4 border border-gray-200 rounded-lg shadow-md">
        <TimeInput value={time} onChange={(value) => setTime(value)} />
      </div>
      <div className="w-full max-w-xs p-4 border border-gray-200 rounded-lg shadow-md">
        <TimeInput
          value={time12}
          onChange={(value) => setTime12(value)}
          format="12"
        />
      </div>
    </div>
  );
}
