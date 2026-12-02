"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface PillButtonProps {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "outline" | "blue-outline" | "solid-blue" | "solid-black";
  className?: string;
  innerClassName?: string;
  ariaLabel?: string;
}

export function PillButton({
  children,
  href,
  external,
  onClick,
  type = "button",
  disabled = false,
  variant = "outline",
  className,
  innerClassName,
  ariaLabel,
}: PillButtonProps) {
  const [hovered, setHovered] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({ x: relX * 6, y: relY * 4 });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setOffset({ x: 0, y: 0 });
  };

  const isSolidBlue = variant === "solid-blue";
  const isSolidBlack = variant === "solid-black";
  const isBlueOutline = variant === "blue-outline";

  const borderAndText = isSolidBlue
    ? "border-[#0012FF] bg-[#0012FF] text-white"
    : isSolidBlack
      ? "border-black bg-black text-white"
      : isBlueOutline
        ? "border-[#0012FF] text-[#0012FF] bg-transparent"
        : "border-black text-black bg-transparent";

  const fillBg = isSolidBlue
    ? "bg-white"
    : isSolidBlack
      ? "bg-white"
      : isBlueOutline
        ? "bg-[#0012FF]"
        : "bg-black";

  const hoverTextColor =
    isSolidBlue || isSolidBlack
      ? isSolidBlue
        ? "text-[#0012FF]"
        : "text-black"
      : "text-white";

  const content = (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: hovered
          ? "transform 0.2s ease-out"
          : "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      className={cn(
        "relative flex justify-center items-center overflow-hidden rounded-[50px] border px-[0.38em] pt-[0.22em] pb-[0.12em] select-none transition-colors duration-300",
        borderAndText,
        disabled && "opacity-45 pointer-events-none",
        innerClassName
      )}
    >
      {/* Animated fill backdrop */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[50px] transition-transform duration-350 ease-[cubic-bezier(0.16,1,0.3,1)]",
          fillBg
        )}
        style={{
          transform: hovered ? "translateY(0%)" : "translateY(102%)",
        }}
      />

      {/* Primary idle text */}
      <span
        className="relative z-10 flex w-max items-center justify-center gap-[0.3em] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          opacity: hovered ? 0 : 1,
          transform: hovered ? "translateY(-35%)" : "translateY(0%)",
        }}
      >
        {children}
      </span>

      {/* Hover clone text */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 z-10 flex items-center justify-center gap-[0.3em] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          hoverTextColor
        )}
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateY(0%)" : "translateY(35%)",
        }}
      >
        {children}
      </span>
    </div>
  );

  const wrapperClass = cn(
    "uppercase block w-max leading-[0.9] tracking-normal cursor-hoverable",
    className
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={wrapperClass}
          onClick={onClick}
          aria-label={ariaLabel}
        >
          {content}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={wrapperClass}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={wrapperClass}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
