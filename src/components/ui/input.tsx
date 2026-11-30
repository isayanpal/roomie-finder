import * as React from "react"

import { cn } from "@/lib/utils"

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-2xl border border-[#100e06]/10 bg-white/70 px-4 py-1 text-base font-medium text-[#100e06] shadow-sm transition-all duration-200 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:font-normal placeholder:text-[#100e06]/35 hover:bg-white/90 focus-visible:border-[#d2b53b]/60 focus-visible:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#d2b53b]/15 disabled:cursor-not-allowed disabled:border-transparent disabled:bg-[#100e06]/[0.04] disabled:text-[#100e06]/60 disabled:shadow-none md:text-sm",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
