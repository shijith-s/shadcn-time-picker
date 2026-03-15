import { TimeInput } from "@/components/ui/time-input";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <div className="w-full max-w-xs">
        <TimeInput />
      </div>
    </div>
  );
}
