import { useEffect, useState } from "react";
import { FastForward, Plus } from "lucide-react";
import { Button } from "./ui/Button";

export function RestTimer({ initialTime, onComplete }) {
  const [timeLeft, setTimeLeft] = useState(initialTime);

  useEffect(() => {
    if (timeLeft <= 0) {
      onComplete();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onComplete]);

  const addTime = () => setTimeLeft(prev => prev + 10);
  const skipTime = () => onComplete();

  // Format MM:SS
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const formattedTime = `${mins}:${secs.toString().padStart(2, '0')}`;

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-[#1a1a24] rounded-2xl border border-[#ff5e00]/50 shadow-2xl animate-in zoom-in-95 duration-300">
      <h3 className="uppercase tracking-widest text-[#ff5e00] font-bold text-sm mb-2">Rest Phase</h3>
      <div className="text-6xl font-black text-white neon-text-orange mb-6 font-mono tracking-tight">
        {formattedTime}
      </div>
      
      <div className="flex gap-4 w-full">
        <Button variant="ghost" onClick={skipTime} className="flex-1 border border-white/10">
          <FastForward size={18} className="mr-2" /> Skip
        </Button>
        <Button variant="ghost" onClick={addTime} className="flex-1 border border-white/10 text-white">
          <Plus size={18} className="mr-2" /> 10s
        </Button>
      </div>
    </div>
  );
}
