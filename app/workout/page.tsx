export default function WorkoutPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center">
      <h1 className="text-3xl font-black uppercase tracking-tighter italic">Workout Planner</h1>
      <p className="text-zinc-400 mt-4 max-w-sm font-medium">
        AI is generating your dynamic multi-day schedule. This module will be implemented in the next step.
      </p>
      <div className="mt-12 p-12 rounded-[32px] glass hover:scale-105 transition-transform duration-500">
        <p className="text-sm font-black text-[#A3E635] uppercase tracking-widest">Dynamic Scheduler Loading...</p>
      </div>
    </div>
  )
}
