import React, { ReactNode } from "react";
import Image from "next/image";

interface SectionProps {
  image: string;
  children?: ReactNode;
  className?: string;
  priority?: boolean;
}

export default function Section({
  image,
  children,
  className = "",
  priority = false,
}: SectionProps) {
  return (
    <section className={`relative w-full overflow-hidden bg-black ${className}`}>
      <Image
        src={image}
        alt=""
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#1F1F21] opacity-85" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center w-full h-full">
        {children}
      </div>
    </section>
  );
}
