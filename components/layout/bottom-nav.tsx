'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Activity, Heart } from 'lucide-react'

const navItems = [
  { href: '/today', icon: Home, label: 'Today' },
  { href: '/vitals', icon: Activity, label: 'Vitals' },
  { href: '/health', icon: Heart, label: 'Health' },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-helsinki/95 backdrop-blur-lg border-t border-helsinki-light/30">
      <div className="max-w-md mx-auto flex justify-around items-center h-16">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors ${
                isActive ? 'text-coral' : 'text-oura-skin/50 hover:text-oura-skin/80'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium tracking-wide">{label}</span>
              {isActive && (
                <span className="absolute bottom-1 w-1 h-1 rounded-full bg-coral" />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
