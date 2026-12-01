import Link from "next/link";

export default function NotFound({ message }: { message?: string }) {
  return (
    <div
      data-page-type="404"
      className="flex min-h-dvh flex-col items-center justify-center px-6 text-center"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#52525b]">
        404
      </p>
      <h1 className="mt-3 text-[2.3rem]">Page not found.</h1>
      {message && (
        <p className="mt-2 max-w-md text-sm text-[#52525b]">{message}</p>
      )}
      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 items-center text-sm underline underline-offset-4"
      >
        ← Home
      </Link>
    </div>
  );
}
