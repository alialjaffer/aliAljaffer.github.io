import { contactData } from "@/data/profile";
import styles from "./lamp.module.css";

const SHOWN = ["Resume", "GitHub", "LinkedIn"];
const links = contactData.filter((c) => SHOWN.includes(c.label));

/** The row of links at the bottom, the same on every page. */
export default function Links() {
  return (
    <nav aria-label="Main" className={styles.links}>
      {links.map(({ label, value }) => (
        <a key={label} href={value}>
          {label.toLowerCase()}
        </a>
      ))}
    </nav>
  );
}
