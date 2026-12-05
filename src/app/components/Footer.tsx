import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full px-7 pb-12 pt-8 text-sm text-[#5f5b54]">
      <div className="mx-auto flex w-full max-w-[760px] flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-t border-[#d9d4cb] pt-5">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="font-serif text-lg text-[#a34e30]">
            ✦
          </span>
          <span className="text-xs">Ali Aljaffer · Riyadh</span>
        </span>
        <span className="flex items-center gap-4">
          <Link
            href="/archive"
            className="inline-flex min-h-6 items-center px-1 hover:text-[#a34e30] hover:underline"
          >
            archive
          </Link>
          <a
            href="/rss.xml"
            aria-label="RSS feed"
            className="inline-flex min-h-6 items-center px-1 hover:text-[#a34e30] hover:underline"
          >
            rss
          </a>
        </span>
      </div>
    </footer>
  );
}