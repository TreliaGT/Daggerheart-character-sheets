"use client";

import React, { useEffect, useState } from "react";

interface NavItem {
  id: string;
  label: string;
  icon?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "vitals", label: "Vitals", icon: "❤️" },
  { id: "traits", label: "Traits", icon: "📊" },
  { id: "weapons-armor", label: "Weapons & Armor", icon: "⚔️" },
  { id: "domain-cards", label: "Domain Cards", icon: "🃏" },
  { id: "class-abilities", label: "Abilities", icon: "✨" },
  { id: "experiences", label: "Experiences", icon: "📜" },
  { id: "inventory", label: "Inventory", icon: "🎒" },
  { id: "background", label: "Background", icon: "📖" },
];

export function AnchorNav() {
  const [activeSection, setActiveSection] = useState<string>("vitals");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const item of NAV_ITEMS) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 shadow-2xl px-3 py-2">
      <div className="max-w-7xl mx-auto flex items-center justify-start flex-wrap sm:justify-center gap-1.5">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                isActive
                  ? "bg-amber-500 text-slate-950 shadow-[0_0_12px_rgba(245,158,11,0.3)] scale-105"
                  : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60"
              }`}
            >
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}