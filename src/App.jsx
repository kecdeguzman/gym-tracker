import { useState, useEffect } from "react";
import { RoutineBuilder } from "./components/RoutineBuilder";
import { WorkoutMode } from "./components/WorkoutMode";
import { Auth } from "./components/Auth";
import { supabase } from "./lib/supabase";
import { LogOut, Loader2 } from "lucide-react";

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function App() {
  const [session, setSession] = useState(null);
  const [loadingSession, setLoadingSession] = useState(true);

  const currentDayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const [selectedDay, setSelectedDay] = useState(currentDayName);

  const [routines, setRoutines] = useState(() => {
    // initialize empty routines map
    return daysOfWeek.reduce((acc, day) => ({ ...acc, [day]: [] }), {});
  });
  
  const [isWorkingOut, setIsWorkingOut] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  // Authentication Setup
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoadingSession(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Fetch routines from Supabase on Login
  useEffect(() => {
    if (!session) return;
    
    const fetchRoutines = async () => {
      setIsSyncing(true);
      const { data } = await supabase
        .from('user_routines')
        .select('routines')
        .eq('user_id', session.user.id)
        .single();
        
      if (data && data.routines) {
        // Merge fetched data onto base empty days
        const init = daysOfWeek.reduce((acc, day) => ({ ...acc, [day]: [] }), {});
        setRoutines({ ...init, ...data.routines });
      }
      setIsSyncing(false);
    };
    
    fetchRoutines();
  }, [session]);

  // Push routines to Supabase when modified
  const saveToCloud = async (newRoutines) => {
    if (!session) return;
    setIsSyncing(true);
    await supabase
      .from('user_routines')
      .upsert({ 
        user_id: session.user.id,
        routines: newRoutines,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' });
    setIsSyncing(false);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setRoutines(daysOfWeek.reduce((acc, day) => ({ ...acc, [day]: [] }), {}));
  };

  if (loadingSession) {
    return (
      <div className="min-h-[100dvh] bg-[#0f0f13] flex items-center justify-center">
        <Loader2 className="animate-spin text-[#39ff14]" size={48} />
      </div>
    );
  }

  if (!session) {
    return <Auth />;
  }

  const exercisesForDay = routines[selectedDay] || [];

  const handleAddExercise = (exercise) => {
    const newRoutines = {
      ...routines,
      [selectedDay]: [...(routines[selectedDay] || []), exercise]
    };
    setRoutines(newRoutines);
    saveToCloud(newRoutines);
  };

  const handleRemoveExercise = (id) => {
    const newRoutines = {
      ...routines,
      [selectedDay]: (routines[selectedDay] || []).filter(ex => ex.id !== id)
    };
    setRoutines(newRoutines);
    saveToCloud(newRoutines);
  };

  const handleEditExercise = (updatedExercise) => {
    const newRoutines = {
      ...routines,
      [selectedDay]: (routines[selectedDay] || []).map(ex => 
        ex.id === updatedExercise.id ? updatedExercise : ex
      )
    };
    setRoutines(newRoutines);
    saveToCloud(newRoutines);
  };

  const handleStartWorkout = () => {
    if (exercisesForDay.length > 0) {
      window.scrollTo(0, 0);
      setIsWorkingOut(true);
    }
  };

  const handleFinishWorkout = () => {
    window.scrollTo(0, 0);
    setIsWorkingOut(false);
  };

  const handleCancelWorkout = () => {
    window.scrollTo(0, 0);
    setIsWorkingOut(false);
  };

  return (
    <div className="min-h-[100dvh] bg-[#0f0f13] text-gray-100 font-sans selection:bg-[#39ff14]/30 selection:text-white flex flex-col">
      {/* Cloud Status / Sign Out Header */}
      {!isWorkingOut && (
        <header className="flex justify-between items-center p-4 border-b border-white/5 bg-black/20">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gray-500">
            {isSyncing ? <Loader2 className="animate-spin text-[#ff5e00]" size={14} /> : <div className="w-2 h-2 rounded-full bg-[#39ff14] shadow-[0_0_8px_#39ff14]"></div>}
            {isSyncing ? 'Syncing...' : 'Cloud Synced'}
          </div>
          <button onClick={handleSignOut} className="text-gray-400 hover:text-white flex items-center gap-2 text-sm font-semibold transition-colors">
            <LogOut size={16} /> Sign Out
          </button>
        </header>
      )}

      <main className="flex-1">
        {!isWorkingOut ? (
          <RoutineBuilder 
            exercises={exercisesForDay} 
            selectedDay={selectedDay}
            onChangeDay={setSelectedDay}
            onAddExercise={handleAddExercise}
            onRemoveExercise={handleRemoveExercise}
            onEditExercise={handleEditExercise}
            onStartWorkout={handleStartWorkout}
          />
        ) : (
          <WorkoutMode 
            exercises={exercisesForDay}
            onFinishWorkout={handleFinishWorkout}
            onCancelWorkout={handleCancelWorkout}
          />
        )}
      </main>
    </div>
  );
}
