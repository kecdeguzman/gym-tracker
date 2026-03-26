import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function Card({ className, children, ...props }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-[#1a1a24]/80 backdrop-blur-md p-4 shadow-xl",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
