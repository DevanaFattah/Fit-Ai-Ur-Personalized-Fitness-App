'use client';

import { useState } from 'react';
import { WeeklyPlan } from '@/lib/workout-schema';
import { generateWorkoutPlan } from '@/actions/generate-schedule';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Loader2, Calendar as CalendarIcon, PlayCircle, Dumbbell } from 'lucide-react';
import { motion } from 'motion/react';

export function WorkoutCalendar({ userId }: { userId: string }) {
  const [plan, setPlan] = useState<WeeklyPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleGenerate = async () => {
    setIsLoading(true);
    setProgress(20);
    
    // Simulate progress animation while the AI generates the schedule
    const progressInterval = setInterval(() => {
      setProgress(prev => (prev < 85 ? prev + 5 : prev));
    }, 400);

    const result = await generateWorkoutPlan(userId, {
      fitnessLevel: "Intermediate",
      goal: "Hypertrophy and Strength",
      equipment: ["Dumbbells", "Barbell", "Bench", "Cable Machine"],
      missedSessions: ["Leg Day"]
    });

    clearInterval(progressInterval);
    setProgress(100);

    if (result.success && result.plan) {
      setPlan(result.plan);
    } else {
      console.error(result.error);
      alert("Failed to generate plan: " + result.error);
    }
    
    setTimeout(() => {
      setIsLoading(false);
      setProgress(0);
    }, 600);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 p-6 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        <div className="text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white flex items-center justify-center md:justify-start gap-3">
            <CalendarIcon className="w-8 h-8 text-emerald-400" />
            AI Dynamic Schedule
          </h2>
          <p className="text-slate-400 text-sm mt-2 font-medium">Personalized by Gemini 3.1 Flash ✦</p>
        </div>
        
        <Button 
          onClick={handleGenerate} 
          disabled={isLoading}
          className="bg-emerald-400 hover:bg-emerald-500 text-slate-900 font-bold rounded-2xl shadow-[0_0_20px_rgba(52,211,153,0.3)] transition-all active:scale-95 px-6 py-6 text-base"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Syncing AI...
            </>
          ) : (
            'Re-generate with AI'
          )}
        </Button>
      </div>

      {isLoading && (
        <div className="space-y-3 p-6 glass rounded-3xl border border-white/5 bg-slate-800/40 backdrop-blur-md">
          <div className="flex justify-between text-xs text-emerald-400 font-bold uppercase tracking-widest">
            <span>Building optimal split...</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} className="h-2 bg-slate-900" indicatorClassName="bg-emerald-400" />
        </div>
      )}

      {!plan && !isLoading && (
        <div className="glass rounded-[32px] p-16 text-center border border-white/5 bg-slate-800/30 backdrop-blur-md shadow-2xl">
          <div className="w-20 h-20 bg-slate-900/80 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
            <Dumbbell className="w-10 h-10 text-slate-600" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">No Active Plan Found</h3>
          <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
            Click the button above to generate your first AI-personalized workout schedule based on your specific goals and available equipment.
          </p>
        </div>
      )}

      {plan && (
        <div className="grid gap-6">
          {plan.days.map((day, idx) => {
            const isRest = day.is_rest_day;
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                key={day.day_number}
                className={`rounded-[32px] p-6 md:p-8 border backdrop-blur-md transition-all ${
                  isRest 
                    ? 'bg-slate-800/30 border-white/5 opacity-60' 
                    : 'bg-slate-800/50 border-emerald-500/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)]'
                }`}
              >
                <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                  <div className="w-full md:w-40 shrink-0 border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0 md:pr-6">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Day {day.day_number}</span>
                    <h3 className={`text-2xl md:text-3xl font-black italic uppercase tracking-tighter mt-1 leading-none ${isRest ? 'text-slate-400' : 'text-emerald-400'}`}>
                      {day.muscle_group}
                    </h3>
                  </div>

                  {!isRest && (
                    <div className="flex-1 grid gap-4">
                      {day.exercises.map((ex, i) => (
                        <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-slate-900/60 border border-white/5 hover:bg-slate-900 transition-colors">
                          <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-white/5">
                              <span className="text-emerald-400 text-sm font-black">{i + 1}</span>
                            </div>
                            <div>
                              <p className="font-bold text-slate-100 text-base">{ex.name}</p>
                              <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-400 font-medium">
                                <span className="bg-slate-800 px-2 py-1 rounded-md text-emerald-400">{ex.sets} Sets × {ex.reps}</span>
                                <span>•</span>
                                <span>{ex.rest_time} rest</span>
                              </div>
                            </div>
                          </div>
                          
                          <a 
                            href={ex.video_url_placeholder} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="mt-4 sm:mt-0 inline-flex items-center text-xs font-bold text-violet-400 hover:text-violet-300 transition-colors bg-violet-500/10 hover:bg-violet-500/20 px-3 py-2 rounded-xl"
                          >
                            <PlayCircle className="w-4 h-4 mr-1.5" />
                            TUTORIAL
                          </a>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {isRest && (
                    <div className="flex-1 flex items-center text-base text-slate-400 font-medium">
                      Active recovery or complete rest. Keep your protein intake high and stay hydrated.
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  );
}
