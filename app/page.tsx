"use client";

import { TimeInput } from "@/components/time-input";
import { useState } from "react";

export default function Home() {
  const [datetimeWithoutSeconds, setDateTimeWithoutSeconds] = useState<
    Date | undefined
  >(new Date());
  const [datetimeWithSeconds, setDateTimeWithSeconds] = useState<
    Date | undefined
  >(new Date());

  const handleChangeDateTimeWithoutSeconds = (date: Date | undefined) => {
    console.log("Time without seconds changed: ", date);
    setDateTimeWithoutSeconds(date);
  };
  const handleChangeDateTimeWithSeconds = (date: Date | undefined) => {
    console.log("Time WIth seconds changed", date);
    setDateTimeWithSeconds(date);
  };

  return (
    <div className="flex flex-col gap-4 items-center justify-center h-screen">
      <div className="w-full max-w-xs p-4 border border-gray-200 rounded-lg shadow-md">
        <TimeInput
          date={datetimeWithoutSeconds}
          setDate={handleChangeDateTimeWithoutSeconds}
        />
      </div>
      <div className="w-full max-w-xs p-4 border border-gray-200 rounded-lg shadow-md">
        <TimeInput
          date={datetimeWithSeconds}
          setDate={(date: Date | undefined) => {
            handleChangeDateTimeWithSeconds(date);
          }}
          showSeconds
        />
      </div>
    </div>
  );
}
