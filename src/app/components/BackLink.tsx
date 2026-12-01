import type React from "react";
import Link from "next/link";

interface BackLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export default function BackLink({
  href,
  children,
  className = "",
}: BackLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center text-sm text-[#52525b] hover:text-[#171717] hover:underline hover:underline-offset-4 ${className}`}
    >
      {children}
    </Link>
  );
}
