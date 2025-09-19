import './globals.css'
import { ReactNode } from 'react'
import NavigationBar from '../components/NavigationBar'
import Footer from '../components/Footer'

export const metadata = {
  title: 'PowerWatch',
  description: 'AI-powered generator monitoring for telecom towers',
}

export default function RootLayout({ children }: { children: ReactNode }){
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <NavigationBar />
        <main className="min-h-[calc(100vh-6rem)]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
