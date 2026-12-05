import type React from "react";
import { SkipLink } from "./SkipLink";

export default function Layout({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`min-h-dvh flex flex-col bg-[#f7f4ef] text-[#1e1c19] ${className}`}>
      <SkipLink />
      {children}
    </div>
  );
}