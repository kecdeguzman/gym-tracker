import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function Button({ className, variant = "primary", children, ...props }) {
  const baseStyles = "inline-flex items-center justify-center rounded-xl font-bold px-4 py-3 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-black text-[#39ff14] border-2 border-[#39ff14] neon-box-green hover:bg-[#39ff14]/10",
    secondary: "bg-black text-[#ff5e00] border-2 border-[#ff5e00] neon-box-orange hover:bg-[#ff5e00]/10",
    ghost: "bg-transparent text-gray-300 hover:text-white hover:bg-white/10",
    danger: "bg-red-500/20 text-red-500 hover:bg-red-500/30",
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}
