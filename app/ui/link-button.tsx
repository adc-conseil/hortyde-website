import Link from "next/link";
import * as React from "react";
import { cn } from "../lib/utils";

type LinkButtonProps = {
  href: string;
  variant?: "default" | "outline" | "hero";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
};

export function LinkButton({
  href,
  variant = "default",
  size = "md",
  className,
  children,
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center font-semibold transition-all hover:scale-105 rounded-sm",
        variant === "default" && "bg-secondary text-black",
        variant === "outline" &&
          "border border-secondary text-black hover:bg-secondary/20 hover:border-secondary",
        variant === "hero" && "bg-primary text-white shadow-lg hover:scale-105",
        size === "sm" && "h-9 px-4 text-sm",
        size === "md" && "h-11 px-5",
        size === "lg" && "h-12 px-8 text-base",
        className,
      )}
    >
      {children}
    </Link>
  );
}
