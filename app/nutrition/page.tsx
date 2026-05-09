export default function NutritionPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center">
      <h1 className="text-3xl font-black uppercase tracking-tighter italic">AI Nutritionist</h1>
      <p className="text-zinc-400 mt-4 max-w-sm font-medium">
        Input your ingredients or budget to get a personalized meal plan. This module will be implemented in the next step.
      </p>
      <div className="mt-12 p-12 rounded-[32px] glass hover:scale-105 transition-transform duration-500">
        <p className="text-sm font-black text-[#A3E635] uppercase tracking-widest">Nutrition Engine Initializing...</p>
      </div>
    </div>
  )
}
