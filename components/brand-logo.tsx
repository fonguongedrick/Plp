"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({ className, showText = true, size = "md" }: BrandLogoProps) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  };

  const textSizeClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <Link href="/" className={cn("flex items-center space-x-3", className)}>
      {/* Brand Logo - Three stacked rectangles */}
      <div className={cn("relative", sizeClasses[size])}>
        <div className="absolute inset-0 flex flex-col justify-between">
          <div className="h-[30%] w-full bg-brand-purple rounded-t-lg shadow-sm" />
          <div className="h-[30%] w-full bg-brand-pink rounded-sm shadow-sm" />
          <div className="h-[30%] w-full bg-brand-yellow rounded-b-lg shadow-sm" />
        </div>
      </div>
      
      {showText && (
        <div className={cn("font-bold text-brand-purple", textSizeClasses[size])}>
          Property Listing Portal
        </div>
      )}
    </Link>
  );
}