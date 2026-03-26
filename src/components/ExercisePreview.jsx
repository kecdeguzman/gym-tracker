import { Info, Target, X, Play } from "lucide-react";
import { Card } from "./ui/Card";

export function ExercisePreview({ exercise, onClose }) {
  if (!exercise) return null;

  const lowerName = exercise.name.toLowerCase();
  let muscles = "Multiple Muscle Groups";
  let tip = "Focus on the eccentric motion. Keep your core tight and maintain a steady breathing rhythm.";
  let videoId = "OQSMhwaQN8Y"; // Generic form guide fallback

  if (lowerName.includes("bench") || lowerName.includes("chest") || lowerName.includes("push") || lowerName.includes("fly")) {
    muscles = "Chest, Triceps, Shoulders";
    tip = "Pinch your shoulder blades together and keep your feet planted firmly on the floor.";
    videoId = "4Y2ZdHCOXok";
  } else if (lowerName.includes("squat") || lowerName.includes("quad") || lowerName.includes("leg press")) {
    muscles = "Quads, Glutes, Core";
    tip = "Keep your chest up and push through your heels. Don't let your knees cave inward.";
    videoId = "gcNh17Ckjgg";
  } else if (lowerName.includes("deadlift") || lowerName.includes("hamstring") || lowerName.includes("rdl")) {
    muscles = "Hamstrings, Glutes, Lower Back";
    tip = "Maintain a neutral spine. Hinge at the hips rather than squatting the weight down.";
    videoId = "wYREQkVtvEc";
  } else if (lowerName.includes("row") || lowerName.includes("pull") || lowerName.includes("lat") || lowerName.includes("back")) {
    muscles = "Lats, Rhomboids, Biceps";
    tip = "Pull with your elbows rather than your hands to better engage the back muscles.";
    videoId = "GZbfZ033f74";
  } else if (lowerName.includes("curl") || lowerName.includes("bicep")) {
    muscles = "Biceps, Forearms";
    tip = "Keep your elbows pinned to your sides. Avoid using momentum to swing the weight up.";
    videoId = "in7Pcmwlsic";
  } else if (lowerName.includes("tri") || lowerName.includes("extension") || lowerName.includes("skullcrusher")) {
    muscles = "Triceps";
    tip = "Keep your elbows stationary and focus entirely on fully extending the arm.";
    videoId = "nRiJVZDpdL0";
  } else if (lowerName.includes("shoulder") || lowerName.includes("raise") || lowerName.includes("overhead press")) {
    muscles = "Deltoids, Traps";
    tip = "Control the weight on the way down. Don't use your legs to cheat unless doing a push press.";
    videoId = "qEwKCR5JCog";
  } else if (lowerName.includes("core") || lowerName.includes("abs") || lowerName.includes("crunch") || lowerName.includes("plank")) {
    muscles = "Rectus Abdominis, Obliques";
    tip = "Breathe out forcefully on the contraction to fully engage the abdominal wall.";
    videoId = "pSHjTRCQxIw";
  }

  return (
    <Card className="relative overflow-hidden border-[#39ff14]/50 mb-6 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4">
      <button 
        onClick={onClose} 
        className="absolute right-3 top-3 p-1 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors z-10"
        aria-label="Close preview"
      >
        <X size={20} />
      </button>
      
      <div className="flex flex-col gap-4">
        <h3 className="text-xl font-bold text-white neon-text-green pr-8">{exercise.name}</h3>
        
        {/* Embedded YouTube Player */}
        <div className="h-48 w-full rounded-xl overflow-hidden border border-[#ff5e00]/50 relative group bg-black shadow-[0_0_15px_rgba(255,94,0,0.3)]">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${videoId}?rel=0`}
            title={`${exercise.name} video tutorial`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <div className="flex flex-col gap-3 text-sm text-gray-300 mt-2">
          <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/5">
            <Target size={18} className="text-[#ff5e00] shrink-0" />
            <span><strong className="text-white">Muscles:</strong> {muscles}</span>
          </div>
          <div className="flex items-start gap-3 bg-white/5 p-3 rounded-lg border border-white/5">
            <Info size={18} className="text-[#39ff14] mt-0.5 shrink-0" />
            <p className="leading-relaxed"><strong className="text-white">Tip:</strong> {tip}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
