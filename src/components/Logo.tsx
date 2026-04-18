import { Calculator } from "lucide-react";
import { Link } from "react-router-dom";

export const Logo = () => {
  return (
    <Link to="/" className="flex items-center gap-3 group" aria-label="City Accountants — home">
      <div className="relative">
        {/* Glow */}
        <div className="absolute inset-0 bg-accent rounded-xl blur-md opacity-40 animate-pulse-glow" aria-hidden="true" />
        {/* Icon container */}
        <div
          className="relative w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center shadow-button"
          style={{ filter: "drop-shadow(0 0 10px hsl(var(--accent-glow) / 0.55))" }}
        >
          <Calculator
            className="w-7 h-7 text-accent"
            fill="currentColor"
            strokeWidth={1.5}
            style={{ transform: "rotate(-12deg)" }}
            aria-hidden="true"
          />
        </div>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight">
          <span className="text-foreground">City</span>
          <span className="text-accent ml-1">Accountants</span>
        </span>
        <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-muted-foreground font-semibold mt-0.5">
          Chartered Accountants
        </span>
      </div>
    </Link>
  );
};
