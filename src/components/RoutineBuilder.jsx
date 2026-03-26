import { useState } from "react";
import { Plus, Dumbbell, Play, Trash2, Pencil, Check } from "lucide-react";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { ExercisePreview } from "./ExercisePreview";

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function RoutineBuilder({ exercises, selectedDay, onChangeDay, onAddExercise, onRemoveExercise, onEditExercise, onStartWorkout }) {
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [sets, setSets] = useState(3);
  const [reps, setReps] = useState(10);
  const [rest, setRest] = useState(60);
  const [previewExercise, setPreviewExercise] = useState(null);

  const handleEditClick = (e, exercise) => {
    e.stopPropagation();
    setName(exercise.name);
    setSets(exercise.sets);
    setReps(exercise.reps);
    setRest(exercise.rest);
    setEditingId(exercise.id);
    
    // Smoothly scroll back to the form
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setName("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    if (editingId) {
      onEditExercise({
        id: editingId,
        name: name.trim(),
        sets: Number(sets),
        reps: Number(reps),
        rest: Number(rest)
      });
      setEditingId(null);
    } else {
      onAddExercise({
        id: crypto.randomUUID(),
        name: name.trim(),
        sets: Number(sets),
        reps: Number(reps),
        rest: Number(rest)
      });
    }
    
    setName("");
  };

  return (
    <div className="flex flex-col gap-6 max-w-md mx-auto w-full pb-24 p-4">
      <div className="text-center mb-2 mt-8">
        <h1 className="text-3xl font-extrabold italic tracking-wider text-white uppercase neon-text-green flex items-center justify-center gap-3">
          <Dumbbell className="text-[#39ff14]" size={36} />
          Gym Tracker
        </h1>
        <p className="text-gray-400 mt-2 font-medium">Build your weapon of choice</p>
      </div>

      {/* Day Selector Strip */}
      <div className="flex overflow-x-auto gap-2 pb-2 mb-2 w-full snap-x" style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
        <style>{`.snap-x::-webkit-scrollbar { display: none; }`}</style>
        {daysOfWeek.map(day => (
          <button
            key={day}
            onClick={() => onChangeDay(day)}
            className={`px-4 py-2 rounded-xl whitespace-nowrap font-bold transition-all snap-center ${
              selectedDay === day 
                ? "bg-[#39ff14]/20 text-[#39ff14] border border-[#39ff14]/50 shadow-[0_0_10px_rgba(57,255,20,0.15)]" 
                : "bg-white/5 text-gray-400 border border-white/5 hover:bg-white/10 hover:text-white"
            }`}
          >
            {day.slice(0, 3)}
          </button>
        ))}
      </div>

      <Card className="border-[#39ff14]/30 relative z-10">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-gray-300">Exercise Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Bench Press" 
              className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#39ff14] focus:ring-1 focus:ring-[#39ff14] transition-all"
            />
          </div>
          
          <div className="flex gap-4">
            <div className="flex flex-col gap-1.5 flex-1 w-1/3">
              <label className="text-sm font-semibold text-gray-300">Sets</label>
              <input 
                type="number" 
                min="1"
                value={sets}
                onChange={(e) => setSets(e.target.value)}
                className="bg-black/50 border border-white/10 rounded-xl px-2 py-3 text-center text-white focus:outline-none focus:border-[#39ff14] transition-all w-full"
              />
            </div>
            <div className="flex flex-col gap-1.5 flex-1 w-1/3">
              <label className="text-sm font-semibold text-gray-300">Reps</label>
              <input 
                type="number" 
                min="1"
                value={reps}
                onChange={(e) => setReps(e.target.value)}
                className="bg-black/50 border border-white/10 rounded-xl px-2 py-3 text-center text-white focus:outline-none focus:border-[#39ff14] transition-all w-full"
              />
            </div>
            <div className="flex flex-col gap-1.5 flex-1 w-1/3">
              <label className="text-sm font-semibold text-gray-300">Rest (s)</label>
              <input 
                type="number" 
                step="10"
                min="0"
                value={rest}
                onChange={(e) => setRest(e.target.value)}
                className="bg-black/50 border border-white/10 rounded-xl px-2 py-3 text-center text-white focus:outline-none focus:border-[#39ff14] transition-all w-full"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-2">
            <Button type="submit" variant="primary" className="w-full gap-2" disabled={!name.trim()}>
              {editingId ? (
                <><Check size={20} /> Save Changes</>
              ) : (
                <><Plus size={20} /> Add Exercise</>
              )}
            </Button>
            {editingId && (
              <Button type="button" variant="ghost" className="w-full border border-white/10" onClick={handleCancelEdit}>
                Cancel Edit
              </Button>
            )}
          </div>
        </form>
      </Card>

      <div className="flex flex-col gap-3 relative z-20">
        <h2 className="text-xl font-bold text-white mb-2 pt-4 border-t border-white/10 block">
          {selectedDay}'s Routine
        </h2>
        
        <ExercisePreview exercise={previewExercise} onClose={() => setPreviewExercise(null)} />

        {exercises.length === 0 ? (
          <div className="text-center p-8 rounded-xl border border-dashed border-white/20 text-gray-500">
            No exercises added for {selectedDay} yet.
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {exercises.map((ex, idx) => (
              <Card 
                key={ex.id} 
                className="flex items-center justify-between p-3 cursor-pointer hover:border-[#39ff14]/50 hover:bg-white/5 transition-all group"
                onClick={() => setPreviewExercise(ex)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-black text-gray-300 text-sm group-hover:bg-[#39ff14]/20 group-hover:text-[#39ff14] transition-colors">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg leading-tight">{ex.name}</h3>
                    <p className="text-sm text-gray-400 mt-0.5">{ex.sets} sets × {ex.reps} reps • {ex.rest}s rest</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <button 
                    onClick={(e) => handleEditClick(e, ex)}
                    className="p-2 text-gray-400 hover:text-[#39ff14] hover:bg-[#39ff14]/10 rounded-lg transition-colors"
                    aria-label="Edit exercise"
                  >
                    <Pencil size={20} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onRemoveExercise(ex.id); }}
                    className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors ml-1"
                    aria-label="Remove exercise"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {exercises.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0f0f13] via-[#0f0f13] to-transparent z-50 flex justify-center pb-8 pt-12 pointer-events-none">
          <Button 
            onClick={onStartWorkout} 
            variant="secondary" 
            className="w-full max-w-md py-4 text-lg gap-2 shadow-[0_0_30px_rgba(255,94,0,0.3)] pointer-events-auto"
          >
            <Play size={24} fill="currentColor" />
            Start Workout
          </Button>
        </div>
      )}
    </div>
  );
}
