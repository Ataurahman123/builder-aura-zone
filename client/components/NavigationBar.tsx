import { Link, NavLink, useLocation } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <svg width="28" height="28" viewBox="0 0 64 64" fill="none" aria-label="PowerWatch logo">
        <defs>
          <linearGradient id="pw" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="100%" stopColor="#00E6FF" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="30" stroke="url(#pw)" strokeWidth="3" fill="transparent" />
        <path d="M28 44l6-12h-8l10-12-4 10h8l-12 14z" fill="url(#pw)" />
      </svg>
      <span className="font-semibold tracking-wider text-lg">PowerWatch</span>
    </Link>
  );
}

const navItems = [
  { to: "/", label: "Home" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/services", label: "Services" },
  { to: "/analytics", label: "Analytics" },
  { to: "/about", label: "About" },
];

export default function NavigationBar() {
  const location = useLocation();
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [isDark]);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur supports-[backdrop-filter]:bg-background/70 bg-background/80 border-b">
      <div className="container flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  isActive || location.pathname === item.to
                    ? "text-primary"
                    : "text-muted-foreground",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/dashboard" className="hidden sm:inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90">
            Live Demo
          </Link>
          <button
            aria-label="Toggle theme"
            onClick={() => setIsDark((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border hover:bg-accent text-muted-foreground"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
