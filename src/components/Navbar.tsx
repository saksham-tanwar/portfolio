import { motion } from "framer-motion";
import { Briefcase, FolderKanban, Home, Layers, Mail, User } from "lucide-react";
import { useState } from "react";
import { profile } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";

const navItems = [
  { href: "#home", label: "Home", icon: Home },
  { href: "#about", label: "About", icon: User },
  { href: "#skills", label: "Skills", icon: Layers },
  { href: "#projects", label: "Projects", icon: FolderKanban },
  { href: "#experience", label: "Experience", icon: Briefcase },
  { href: "#contact", label: "Contact", icon: Mail },
];

export default function Navbar() {
  const active = useActiveSection(navItems.map((n) => n.href.slice(1)));
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex items-center justify-center gap-2 px-4 sm:top-4 md:top-5">
      <nav className="flex items-center gap-1 rounded-full border border-border bg-surface/80 p-1.5 shadow-lg shadow-black/30 backdrop-blur-md">
        {navItems.map((item) => {
          const id = item.href.slice(1);
          const isActive = active === id;
          return (
            <a
              key={item.href}
              href={item.href}
              aria-label={item.label}
              onMouseEnter={() => setHovered(id)}
              onMouseLeave={() => setHovered(null)}
              className="relative flex h-9 w-9 items-center justify-center rounded-full sm:h-10 sm:w-10"
            >
              {isActive && (
                <motion.span
                  layoutId="nav-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-accent"
                />
              )}
              <item.icon
                size={17}
                className={`relative transition-colors ${
                  isActive ? "text-void" : "text-muted hover:text-ink"
                }`}
              />
              {hovered === id && !isActive && (
                <motion.span
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -bottom-8 whitespace-nowrap rounded-md bg-ink px-2 py-1 font-mono text-[10px] text-bg"
                >
                  {item.label}
                </motion.span>
              )}
            </a>
          );
        })}
      </nav>

      <a
        href={profile.resumeUrl}
        download
        className="hidden items-center rounded-full border border-border bg-surface/80 px-4 py-2.5 font-mono text-[12px] text-ink shadow-lg shadow-black/30 backdrop-blur-md transition-colors hover:border-accent hover:text-accent-soft sm:flex"
      >
        Resume
      </a>
    </header>
  );
}
