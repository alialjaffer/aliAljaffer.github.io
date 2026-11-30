import Link from "next/link";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { certsData, contactData } from "@/data/profile";
import { getVisibleCaseStudies } from "@/lib/case-studies";
import styles from "./home.module.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-dm-sans",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export default function Home() {
  const posts = [
    ...(getVisibleCaseStudies("blog") ?? []),
    ...(getVisibleCaseStudies("project") ?? []),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const latestPosts = posts.slice(0, 12);
  const certs = [...certsData].sort((a, b) => b.order - a.order);

  return (
    <div className={`${styles.page} ${dmSans.variable} ${dmSerif.variable}`}>
      <a className={styles.skipLink} href="#main-content">
        Skip to content
      </a>

      <div className={styles.shell}>
        <header>
          <h1>Ali Aljaffer</h1>
          <p className={styles.role}>Platform Engineer · Riyadh, KSA</p>
          <nav aria-label="Links">
            <ul className={styles.links}>
              {contactData.map((contact) => (
                <li key={contact.label}>
                  <a
                    className={styles.link}
                    href={contact.value}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${contact.label} (opens in new tab)`}
                  >
                    {typeof contact.icon === "function" ? (
                      <contact.icon aria-hidden="true" />
                    ) : (
                      <FontAwesomeIcon icon={contact.icon} aria-hidden="true" />
                    )}
                    <span>{contact.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <main id="main-content" className={styles.main}>
          <div className={styles.columns}>
            <div className={styles.left}>
              <section aria-labelledby="about-heading">
                <h2 id="about-heading" className={styles.sectionTitle}>
                  About
                </h2>
                <p className={styles.about}>
                  I started as a web developer and slowly fell down the
                  infrastructure rabbit hole - these days I build and run cloud
                  platforms in Riyadh for Saudi AZM.
                </p>
              </section>

              <section
                aria-labelledby="certifications-heading"
                className={styles.certs}
              >
                <h2 id="certifications-heading" className={styles.sectionTitle}>
                  Certifications
                </h2>
                <ul className={styles.certList}>
                  {certs.map((cert) => (
                    <li key={cert.name} className={styles.certRow}>
                      <a
                        className={styles.certName}
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${cert.name} (opens in new tab)`}
                      >
                        {cert.name}
                      </a>
                      <span className={styles.certDate}>{cert.date}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section aria-labelledby="posts-heading">
              <h2 id="posts-heading" className={styles.sectionTitle}>
                Posts
              </h2>
              <ul className={styles.postList}>
                {latestPosts.map((post) => (
                  <li key={post.caseStudyId}>
                    <Link
                      className={styles.postRow}
                      href={`/case-study/${post.caseStudyId}`}
                    >
                      <span className={styles.postTitle}>{post.name}</span>
                      <span className={styles.leader} aria-hidden="true" />
                      <time className={styles.postDate} dateTime={post.date}>
                        {dateFormat.format(new Date(post.date))}
                      </time>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link className={styles.archive} href="/archive">
                All {posts.length} posts →
              </Link>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
