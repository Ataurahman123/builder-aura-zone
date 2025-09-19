'use client'

export default function Footer(){
  return (
    <footer className="border-t mt-20">
      <div className="container mx-auto py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} PowerWatch. All rights reserved.</p>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <a href="/about" className="hover:text-primary">About</a>
          <a href="/services" className="hover:text-primary">Services</a>
          <a href="/analytics" className="hover:text-primary">Analytics</a>
          <a href="mailto:contact@powerwatch.ai" className="hover:text-primary">contact@powerwatch.ai</a>
        </div>
      </div>
    </footer>
  )
}
