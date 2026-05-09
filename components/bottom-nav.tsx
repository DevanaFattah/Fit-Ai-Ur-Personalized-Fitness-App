'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Dumbbell, Utensils, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/workout', label: 'Workout', icon: Dumbbell },
  { href: '/nutrition', label: 'Fuel', icon: Utensils },
  { href: '/profile', label: 'Profile', icon: User },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-24 items-center justify-around glass-nav px-8 pb-6 sm:hidden">
      {navItems.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex flex-col items-center justify-center gap-1.5 transition-all duration-300 relative",
              isActive ? "text-[#A3E635]" : "text-zinc-500 hover:text-zinc-300"
            )}
          >
            {isActive && (
              <div className="absolute -top-3 w-1.5 h-1.5 rounded-full bg-[#A3E635] shadow-[0_0_10px_#A3E635]" />
            )}
            <Icon className={cn("h-6 w-6 transition-transform", isActive && "scale-110")} />
            <span className={cn(
              "text-[10px] font-black uppercase tracking-tighter",
              isActive ? "opacity-100" : "opacity-60"
            )}>
              {label}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
