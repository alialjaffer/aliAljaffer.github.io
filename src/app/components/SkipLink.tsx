export function SkipLink({ href = "#main-content" }: { href?: string }) {
  return (
    <a
      href={href}
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded focus:bg-[#1e1c19] focus:px-3 focus:py-2 focus:text-sm focus:text-[#f7f4ef]"
    >
      Skip to main content
    </a>
  );
}