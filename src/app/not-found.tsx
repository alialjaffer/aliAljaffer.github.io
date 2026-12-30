import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist.",
  alternates: { canonical: null },
};

export default function NotFound({ message }: { message?: string }) {
  return (
    <main
      id="main-content"
      data-page-type="404"
      className="flex flex-1 flex-col items-center justify-center px-6 text-center"
    >
      <h1 className="text-[2.3rem]">Page not found.</h1>
      {message && (
        <p className="mt-2 max-w-md text-sm text-muted">{message}</p>
      )}
      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 items-center text-sm underline underline-offset-4"
      >
        ← Home
      </Link>
    </main>
  );
}
