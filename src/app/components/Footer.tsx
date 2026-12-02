import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full px-5 pb-6 text-xs text-[#52525b] sm:px-6">
      <div className="mx-auto flex w-full max-w-[53.75rem] flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#e5e5e5] pt-4">
        <span>© {new Date().getFullYear()} Ali Aljaffer</span>
        <span className="flex items-center gap-4">
          <Link href="/archive" className="inline-flex min-h-6 items-center px-1 hover:text-[#171717] hover:underline">
            archive
          </Link>
          <a
            href="/rss.xml"
            aria-label="RSS feed"
            className="inline-flex min-h-6 items-center px-1 hover:text-[#171717] hover:underline"
          >
            rss
          </a>
        </span>
      </div>
    </footer>
  );
}
