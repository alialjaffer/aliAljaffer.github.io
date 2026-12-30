import Link from "next/link";
import { contactData } from "@/data/profile";
import styles from "./lamp.module.css";

const [resume, ...others] = ["Resume", "GitHub", "LinkedIn"].map((label) => (
  <a key={label} href={contactData.find((c) => c.label === label)?.value}>
    {label.toLowerCase()}
  </a>
));

/** The row of links at the bottom. The home page has the resume where others have home. */
export default function Links({ home }: { home: boolean }) {
  return (
    <nav aria-label="Main" className={styles.links}>
      {home ? resume : <Link href="/">home</Link>}
      {others}
    </nav>
  );
}
