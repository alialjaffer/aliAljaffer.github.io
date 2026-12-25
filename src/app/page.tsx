import Link from "next/link";
import localFont from "next/font/local";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { certsData, contactData, learning } from "@/data/profile";
import { getVisibleCaseStudies } from "@/lib/case-studies";
import RandomArsenalIcon from "@/app/components/RandomArsenalIcon";
import styles from "./home.module.css";

const textFont = localFont({
  src: "../brand/fonts/Karla.woff2",
  weight: "200 800",
  variable: "--font-text",
  display: "swap",
});

const nameFont = localFont({
  src: "../brand/fonts/Fraunces-Latin.woff2",
  weight: "500",
  variable: "--font-name",
  display: "swap",
});

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function certDateTime(label: string) {
  const parsed = new Date(`1 ${label}`);
  return `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(2, "0")}`;
}

export default function Home() {
  const posts = [
    ...(getVisibleCaseStudies("blog") ?? []),
    ...(getVisibleCaseStudies("project") ?? []),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const visiblePosts = posts.slice(0, 12);
  const certifications = certsData.toSorted((a, b) => b.order - a.order);

  return (
    <div className={`${styles.page} ${textFont.variable} ${nameFont.variable}`}>
      <a className={styles.skipLink} href="#main-content">
        Skip to content
      </a>

      <div className={styles.pageShell}>
        <header className={styles.siteHeader}>
          <div className={styles.headerTop}>
            <h1>Ali Aljaffer</h1>
            <div className={styles.arsenal}>
              <RandomArsenalIcon />
            </div>
          </div>
          <p className={styles.roleLine}>Platform Engineer · Riyadh, KSA</p>
          <nav aria-label="Social links" className={styles.linksRow}>
            {contactData.map((contact) => (
              <a
                className={styles.profileLink}
                href={contact.value}
                key={contact.label}
                rel="noreferrer"
                target="_blank"
                aria-label={`${contact.label} (opens in new tab)`}
              >
                {typeof contact.icon === "function" ? (
                  <contact.icon aria-hidden="true" />
                ) : (
                  <FontAwesomeIcon aria-hidden="true" icon={contact.icon} />
                )}
                <span>{contact.label.toLowerCase()}</span>
              </a>
            ))}
          </nav>
          {learning.length > 0 && (
            <p className={styles.learning}>
              <span>currently learning:</span>
              {learning.map(({ name, url, icon: Icon }, index) => (
                <span key={name} className={styles.learningItem}>
                  {index > 0 && <span aria-hidden="true">·</span>}
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${name} (opens in new tab)`}
                    className={styles.learningLink}
                  >
                    <Icon aria-hidden="true" />
                    {name.toLowerCase()}
                  </a>
                </span>
              ))}
            </p>
          )}
        </header>

        <main id="main-content" tabIndex={-1}>
          <div className={styles.contentGrid}>
            <section
              className={styles.aboutSection}
              aria-labelledby="about-heading"
            >
              <h2 id="about-heading">About</h2>
              <p>
                I started as a web developer and slowly fell down the
                infrastructure rabbit hole - these days I build and run cloud
                platforms in Riyadh for Saudi AZM.
              </p>
            </section>

            <section
              className={styles.postsSection}
              aria-labelledby="posts-heading"
            >
              <h2 id="posts-heading">Posts</h2>
              <ul className={styles.postList}>
                {visiblePosts.map((post) => (
                  <li className={styles.postRow} key={post.caseStudyId}>
                    <Link
                      className={styles.postLink}
                      href={`/case-study/${post.caseStudyId}`}
                    >
                      <span className={styles.postTitle}>{post.name}</span>
                      <span aria-hidden="true" className={styles.postLeader} />
                      <time dateTime={post.date}>
                        {dateFormat.format(new Date(post.date))}
                      </time>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link className={styles.archiveLink} href="/archive">
                All {posts.length} posts <span aria-hidden="true">→</span>
              </Link>
            </section>

            <section
              className={styles.certificationsSection}
              aria-labelledby="certifications-heading"
            >
              <h2 id="certifications-heading">Certifications</h2>
              <ul className={styles.certificationList}>
                {certifications.map((certification) => (
                  <li key={certification.name}>
                    <a
                      className={styles.certificationLink}
                      href={certification.url}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <span>{certification.short ?? certification.name}</span>
                      <time dateTime={certDateTime(certification.date)}>
                        {certification.date}
                      </time>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
