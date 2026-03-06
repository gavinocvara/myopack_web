import type { Metadata, Viewport } from 'next'
import './globals.css'
import { EMGProvider } from '@/lib/emg/context'
import { Header } from '@/components/layout/header'
import { BottomNav } from '@/components/layout/bottom-nav'

export const metadata: Metadata = {
  title: 'MyoPack',
  description: 'EMG Rehab System — real-time muscle balance monitoring',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-oura-black text-white antialiased">
        <EMGProvider>
          <div className="min-h-screen flex flex-col max-w-md mx-auto relative">
            <Header />
            <main className="flex-1 overflow-y-auto pb-20">
              {children}
            </main>
            <BottomNav />
          </div>
        </EMGProvider>
      </body>
    </html>
  )
}
