import { cn } from "@/lib/utils";
import { type InputHTMLAttributes, forwardRef } from "react";

const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full px-4 py-2.5 rounded-xl border border-luna-200 bg-white text-sm",
        "placeholder:text-luna-300 text-luna-900",
        "focus:outline-none focus:ring-2 focus:ring-luna-400 focus:border-transparent",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "transition-all duration-150",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
export { Input };
