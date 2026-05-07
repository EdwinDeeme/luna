"use client";
import { cn } from "@/lib/utils";
import { type SelectHTMLAttributes, forwardRef } from "react";

const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        "w-full px-4 py-2.5 rounded-xl border border-luna-200 bg-white text-sm",
        "text-luna-900 focus:outline-none focus:ring-2 focus:ring-luna-400 focus:border-transparent",
        "disabled:opacity-50 disabled:cursor-not-allowed appearance-none cursor-pointer",
        "transition-all duration-150",
        className
      )}
      {...props}
    >
      {children}
    </select>
  )
);
Select.displayName = "Select";
export { Select };
