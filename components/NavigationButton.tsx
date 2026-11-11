"use client";
import React from "react";
import { useRouter, usePathname } from "next/navigation";

interface NavigationButtonProps {
  routeName: string;
  value: string;
  className?: string;
}

export default function NavigationButton({
  routeName,
  value,
  className = "",
}: NavigationButtonProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleClick = () => {
    const normalizedRoute =
      routeName.startsWith("/")
        ? `${pathname}${routeName}`
        : `${pathname}/${routeName}`;

    router.push(normalizedRoute);
  };

  return (
    <button
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium text-sm rounded-lg cursor-pointer hover:bg-blue-700 active:bg-blue-800 transition shadow-xs ${className}`}
    >
      {value}
    </button>
  );
}
