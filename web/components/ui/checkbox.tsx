"use client";

import * as React from "react";
import { Check, Minus } from "lucide-react";

import { cn } from "@/lib/utils";

interface CheckboxProps {
  checked?: boolean | "indeterminate";
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
  "aria-label"?: string;
}

export function Checkbox({
  checked,
  onCheckedChange,
  className,
  ...props
}: CheckboxProps) {
  const isChecked = checked === true;
  const isIndeterminate = checked === "indeterminate";
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={isIndeterminate ? "mixed" : isChecked}
      onClick={(e) => {
        e.stopPropagation();
        onCheckedChange?.(!isChecked);
      }}
      className={cn(
        "flex h-4 w-4 shrink-0 items-center justify-center rounded border shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isChecked || isIndeterminate
          ? "border-primary bg-primary text-primary-foreground"
          : "border-input bg-background",
        className
      )}
      {...props}
    >
      {isIndeterminate ? (
        <Minus className="h-3 w-3" />
      ) : isChecked ? (
        <Check className="h-3 w-3" />
      ) : null}
    </button>
  );
}
