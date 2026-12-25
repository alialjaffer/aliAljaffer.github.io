import type { SVGProps } from "react";

type SubBarIconProps = SVGProps<SVGSVGElement>;

export function SubBarIcon({ className, ...props }: SubBarIconProps) {
  return (
    <svg
      viewBox="195 180 690 752"
      fill="currentColor"
      fillRule="evenodd"
      role="img"
      aria-label="subBar"
      className={className}
      {...props}
    >
      <path d="M300 694V480A230 230 0 0 1 530 250H640V480H562a32 32 0 0 0 -32 32V694ZM368 432a24 24 0 1 0 48 0a24 24 0 1 0 -48 0ZM460 432a24 24 0 1 0 48 0a24 24 0 1 0 -48 0Z" />
      <path d="M726 190h52a62 62 0 0 1 62 62v226a62 62 0 0 1 -62 62h-52a62 62 0 0 1 -62 -62v-226a62 62 0 0 1 62 -62ZM778 262a22 22 0 0 0 -22 22v162a22 22 0 0 0 44 0v-162a22 22 0 0 0 -22 -22Z" />
      <rect x="262" y="718" width="306" height="70" rx="26" />
      <path d="M300 812H530V924H300Z" />
    </svg>
  );
}
