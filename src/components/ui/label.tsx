import { cn } from "@/lib/utils";
import { type LabelHTMLAttributes } from "react";

function Label({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("block text-sm font-medium text-luna-700 mb-1.5", className)}
      {...props}
    />
  );
}
export { Label };
