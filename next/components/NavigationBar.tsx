'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'

export default function NavigationBar(){
  const pathname = usePathname()
  const [dark, setDark] = useState(true)

  useEffect(()=>{
    document.documentElement.classList.toggle('dark', dark)
  },[dark])

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-background/60 border-b">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <img src="/powerwatch-logo.svg" alt="PowerWatch" width={36} height={36} />
          <span className="font-semibold tracking-wider">PowerWatch</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className={pathname === '/' ? 'text-primary' : 'text-muted-foreground'}>Home</Link>
          <Link href="/dashboard" className={pathname.startsWith('/dashboard') ? 'text-primary' : 'text-muted-foreground'}>Dashboard</Link>
          <Link href="/services" className={pathname === '/services' ? 'text-primary' : 'text-muted-foreground'}>Services</Link>
          <Link href="/analytics" className={pathname === '/analytics' ? 'text-primary' : 'text-muted-foreground'}>Analytics</Link>
          <Link href="/about" className={pathname === '/about' ? 'text-primary' : 'text-muted-foreground'}>About</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="hidden sm:inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground">Live Demo</Link>
          <button onClick={()=>setDark(d=>!d)} aria-label="Toggle theme" className="h-9 w-9 rounded-md border flex items-center justify-center">
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  )
}
