import { useState } from "react";
import { Check, ChevronLeft, ArrowRight } from "lucide-react";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { RestTimer } from "./RestTimer";

export function WorkoutMode({ exercises, onFinishWorkout, onCancelWorkout }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  // setsCompleted[exerciseId] = [true, false, ...]
  const [setsCompleted, setSetsCompleted] = useState(() => {
    const initialSets = {};
    exercises.forEach(ex => {
      initialSets[ex.id] = Array(ex.sets).fill(false);
    });
    return initialSets;
  });
  const [isResting, setIsResting] = useState(false);

  const currentExercise = exercises[currentIdx];

  const handleToggleSet = (setIndex) => {
    if (isResting) return; // Disable ticking sets while resting

    setSetsCompleted(prev => {
      const newSets = [...prev[currentExercise.id]];
      const wasCompleted = newSets[setIndex];
      newSets[setIndex] = !wasCompleted;

      // If we just completed a set (changed from false to true), start rest timer
      // except if it's the very last set of the exercise.
      const isLastSet = newSets.every(Boolean);

      if (!wasCompleted) {
        if (!isLastSet && currentExercise.rest > 0) {
          setIsResting(true);
        }
      }

      return {
        ...prev,
        [currentExercise.id]: newSets
      };
    });
  };

  const handleRestComplete = () => {
    setIsResting(false);
  };

  const handleNextExercise = () => {
    if (currentIdx < exercises.length - 1) {
      setCurrentIdx(curr => curr + 1);
      setIsResting(false);
    } else {
      onFinishWorkout();
    }
  };

  if (!currentExercise || !setsCompleted[currentExercise.id]) return null;

  const currentExerciseSets = setsCompleted[currentExercise.id];
  const isExerciseDone = currentExerciseSets.every(Boolean);
  const isLastExercise = currentIdx === exercises.length - 1;

  return (
    <div className="flex flex-col h-full min-h-[100dvh] max-w-md mx-auto w-full pb-24 relative">
      <header className="flex items-center justify-between p-4 sticky top-0 bg-[#0f0f13]/90 backdrop-blur-md z-40 border-b border-white/5">
        <button onClick={onCancelWorkout} className="text-gray-400 hover:text-white flex items-center gap-1 transition-colors">
          <ChevronLeft size={20} /> Quit
        </button>
        <span className="font-bold text-white text-sm tracking-widest uppercase opacity-80">
          Exercise {currentIdx + 1} of {exercises.length}
        </span>
        <div className="w-16"></div> {/* spacer for centering */}
      </header>

      <div className="p-4 flex-1 flex flex-col pt-8">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-black italic text-white neon-text-green uppercase tracking-wide">
            {currentExercise.name}
          </h2>
          <p className="text-xl text-gray-400 mt-2 font-medium">
            Target: {currentExercise.reps} Reps
          </p>
        </div>

        {isResting ? (
          <div className="mt-8">
            <RestTimer initialTime={currentExercise.rest} onComplete={handleRestComplete} />
          </div>
        ) : (
          <div className="flex flex-col gap-4 mt-4">
            {currentExerciseSets.map((isDone, idx) => (
              <Card 
                key={idx} 
                className={`flex items-center justify-between p-5 cursor-pointer transition-all duration-300 border-2 ${
                  isDone 
                    ? "border-[#39ff14]/50 bg-[#39ff14]/10 opacity-60 scale-[0.98]" 
                    : "border-white/10 hover:border-[#39ff14]/50 hover:bg-white/5"
                }`}
                onClick={() => handleToggleSet(idx)}
              >
                <span className={`text-xl font-bold ${isDone ? "text-[#39ff14]" : "text-white"}`}>
                  Set {idx + 1}
                </span>
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${
                  isDone 
                    ? "border-[#39ff14] bg-[#39ff14] text-black" 
                    : "border-gray-500 text-transparent"
                }`}>
                  <Check size={20} className={isDone ? "opacity-100" : "opacity-0"} strokeWidth={3} />
                </div>
              </Card>
            ))}
          </div>
        )}

        {isExerciseDone && !isResting && (
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0f0f13] via-[#0f0f13] to-transparent z-50 flex justify-center pb-8 pt-12 pointer-events-none">
            <Button 
              variant="secondary" 
              className="w-full max-w-md py-5 text-xl font-black uppercase tracking-wider gap-2 shadow-[0_0_30px_rgba(255,94,0,0.3)] animate-in fade-in slide-in-from-bottom-4 pointer-events-auto"
              onClick={handleNextExercise}
            >
              {isLastExercise ? "Finish Workout" : "Next Exercise"}
              <ArrowRight size={24} />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
