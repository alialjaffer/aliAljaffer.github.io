import type { ReactNode } from "react";

export default function SectionLabel({
  id,
  children,
  note,
}: {
  id?: string;
  children: ReactNode;
  note?: string;
  line?: "strong" | "weak";
}) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <h2 className="whitespace-nowrap text-xs font-semibold uppercase tracking-[0.14em] text-[#5f5b54]">
        <span id={id} className="scroll-mt-24">
          {children}
        </span>
      </h2>
      <span aria-hidden="true" className="h-px w-5 bg-[#a34e30]" />
      <span aria-hidden="true" className="h-px flex-1 bg-[#d9d4cb]" />
      {note && (
        <span className="whitespace-nowrap text-xs text-[#5f5b54]">{note}</span>
      )}
    </div>
  );
}