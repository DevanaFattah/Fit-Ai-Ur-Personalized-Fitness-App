'use client'

import { motion } from 'motion/react'
import { BottomNav } from '@/components/bottom-nav'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dumbbell, Clock, Flame, Zap, Zap as Sparkle, ArrowRight } from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export default function Dashboard() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 p-6 md:p-8 lg:p-12 max-w-4xl mx-auto w-full pb-32">
        <header className="flex justify-between items-center mb-8 relative z-10">
          <div>
            <p className="text-muted-foreground text-xs font-bold uppercase tracking-[0.2em] mb-1">{today}</p>
            <h1 className="text-3xl font-bold tracking-tight">Hey, <span className="text-[#A3E635]">Champ</span>. Ready to grind?</h1>
          </div>
          <div className="w-12 h-12 rounded-full border-2 border-[#A3E635] p-0.5">
            <div className="w-full h-full bg-zinc-800 rounded-full flex items-center justify-center text-xs font-bold">JD</div>
          </div>
        </header>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-12 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Main Workout Section */}
          <motion.section variants={itemVariants} className="md:col-span-7 flex flex-col gap-6">
            <div className="flex-1 glass rounded-[32px] p-8 flex flex-col justify-between min-h-[400px]">
              <div>
                <div className="flex justify-between items-start">
                  <Badge variant="outline" className="bg-[#A3E635]/10 text-[#A3E635] text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-wider border-[#A3E635]/20">
                    Today's Session
                  </Badge>
                  <span className="text-zinc-400 text-sm font-medium flex items-center gap-2">
                    <Clock className="w-4 h-4" /> 65 Minutes
                  </span>
                </div>
                <h2 className="text-5xl md:text-6xl font-black mt-6 leading-[0.9] tracking-tighter uppercase italic">
                  PUSH DAY<br />
                  <span className="opacity-30 not-italic">HYPERTROPHY</span>
                </h2>
                <div className="flex gap-4 mt-8">
                  {['Chest', 'Shoulders', 'Triceps'].map((muscle) => (
                    <div key={muscle} className="flex items-center gap-2 text-sm text-zinc-300 font-medium">
                      <div className="w-2 h-2 rounded-full bg-[#A3E635]" /> {muscle}
                    </div>
                  ))}
                </div>
              </div>
              <Button className="w-full bg-[#A3E635] hover:bg-[#A3E635]/90 text-black font-black py-8 rounded-2xl text-xl mt-8 transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer">
                START WORKOUT
              </Button>
            </div>

            <div className="glass rounded-[32px] p-6 flex items-center gap-6">
              <div className="w-16 h-16 bg-zinc-800/80 rounded-2xl flex items-center justify-center text-2xl shadow-inner">
                <Sparkle className="text-amber-400 h-8 w-8" />
              </div>
              <div>
                <h3 className="font-bold text-lg">AI Recommendation</h3>
                <p className="text-zinc-400 text-sm leading-relaxed max-w-[400px]">
                  Based on last week's performance, I've adjusted your bench press volume by 10% for optimal hypertrophy.
                </p>
              </div>
            </div>
          </motion.section>

          {/* Sidebar Section: Macros and Streak */}
          <motion.section variants={itemVariants} className="md:col-span-5 flex flex-col gap-6">
            <div className="flex-1 glass rounded-[32px] p-8">
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-8">Daily Fuel Intake</h3>
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between text-sm mb-3 font-bold">
                    <span>Calories</span>
                    <span className="text-[#A3E635]">2,140 <span className="text-zinc-500 font-normal">/ 2,800 kcal</span></span>
                  </div>
                  <Progress value={76} className="h-2.5 bg-zinc-800" indicatorClassName="bg-[#A3E635]" />
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <span className="text-[10px] uppercase text-zinc-500 font-black block mb-2">Protein</span>
                    <div className="text-xl font-black italic">142g</div>
                    <Progress value={80} className="h-1.5 bg-zinc-800 mt-2" indicatorClassName="bg-blue-500" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-zinc-500 font-black block mb-2">Carbs</span>
                    <div className="text-xl font-black italic">210g</div>
                    <Progress value={65} className="h-1.5 bg-zinc-800 mt-2" indicatorClassName="bg-orange-500" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-zinc-500 font-black block mb-2">Fats</span>
                    <div className="text-xl font-black italic">58g</div>
                    <Progress value={50} className="h-1.5 bg-zinc-800 mt-2" indicatorClassName="bg-pink-500" />
                  </div>
                </div>
              </div>

              <div className="mt-10 p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-lg">🥗</div>
                  <div>
                    <p className="text-xs font-bold">Lunch Suggestion</p>
                    <p className="text-[10px] text-zinc-400">Chicken Quinoa Bowl</p>
                  </div>
                </div>
                <Button variant="ghost" className="text-xs font-bold text-[#A3E635] hover:bg-[#A3E635]/10 h-8 px-3 rounded-lg">VIEW</Button>
              </div>
            </div>

            <div className="h-28 bg-gradient-to-r from-[#A3E635] to-emerald-400 rounded-[32px] p-6 flex items-center justify-between overflow-hidden relative shadow-lg shadow-lime-900/10">
              <div className="text-black relative z-10">
                <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Streak</p>
                <p className="text-2xl font-black italic tracking-tighter">14 DAYS STRONG</p>
              </div>
              <div className="w-14 h-14 bg-black/10 rounded-full flex items-center justify-center text-2xl relative z-10 backdrop-blur-sm">🔥</div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-12 -mt-12 blur-2xl" />
            </div>
          </motion.section>
        </motion.div>
      </main>

      <BottomNav />
    </div>
  )
}
