import { useState, useEffect } from "react";
import { cn } from "../utils";
import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
      <div
        className={cn(
          "inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface/80 px-2 py-2 transition-all duration-300",
          scrolled ? "shadow-md shadow-black/20" : ""
        )}
      >
        {/* Logo */}
        <div className="w-9 h-9 rounded-full relative group cursor-pointer flex items-center justify-center shrink-0 transition-transform hover:scale-110">
          <div className="absolute inset-0 rounded-full accent-gradient animate-gradient-shift group-hover:[animation-direction:reverse]" />
          <div className="absolute inset-[2px] rounded-full bg-bg flex items-center justify-center">
            <span className="font-display italic text-[13px] text-text-primary leading-none mt-0.5">JA</span>
          </div>
        </div>

        {/* Divider */}
        <div className="w-px h-5 bg-stroke mx-2 hidden sm:block" />

        {/* Nav Links */}
        <div className="flex items-center gap-1">
          {["Home", "Work", "Resume"].map((item, i) => (
            <button
              key={item}
              className={cn(
                "text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors",
                i === 0
                  ? "text-text-primary bg-stroke/50"
                  : "text-muted hover:text-text-primary hover:bg-stroke/50"
              )}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className="w-px h-5 bg-stroke mx-2 hidden sm:block" />

        {/* Say Hi Button */}
        <div className="relative group shrink-0 ml-1 sm:ml-0">
          <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <button className="relative flex items-center gap-1.5 text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 bg-surface backdrop-blur-md text-text-primary transition-colors">
            Say hi <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </nav>
  );
}
