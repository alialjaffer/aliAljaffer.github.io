import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  certsData,
  contactData,
  learning,
} from "@/data/profile";
import { getVisibleCaseStudies } from "@/lib/case-studies";
import RandomArsenalIcon from "@/app/components/RandomArsenalIcon";
import styles from "./home.module.css";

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
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main-content">
        Skip to content
      </a>

      <header className={styles.topBar}>
        <div className={styles.topBarInner}>
          <h1 className={styles.wordmark}>
            Ali <span className={styles.wordmarkAccent}>Aljaffer</span>
          </h1>
          <nav aria-label="Site" className={styles.nav}>
            <a href="#writing">Writing</a>
            <Link href="/archive">Archive</Link>
            <a href="#certifications">Certs</a>
            <a href="/rss.xml">RSS</a>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <div className={styles.hero}>
          <p className={styles.kicker}>Platform Engineer · Riyadh, KSA</p>
          <h2 className={styles.heroTitle}>
            Building the systems <em>behind</em> the product.
          </h2>
          <p className={styles.lede}>
            I started as a web developer and slowly fell down the infrastructure
            rabbit hole - these days I build and run cloud platforms in Riyadh
            for Saudi AZM.
          </p>
          <ul className={styles.links}>
            {contactData.map((contact) => (
              <li key={contact.label}>
                <a
                  className={styles.profileLink}
                  href={contact.value}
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
              </li>
            ))}
          </ul>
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
        </div>

        <section
          id="writing"
          className={styles.section}
          aria-labelledby="writing-heading"
        >
          <div className={styles.sectionHead}>
            <h2 id="writing-heading" className={styles.sectionTitle}>
              Selected writing
            </h2>
            <Link className={styles.moreLink} href="/archive">
              All {posts.length} posts <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className={styles.posts}>
            {visiblePosts.map((post) => (
              <li className={styles.postRow} key={post.caseStudyId}>
                <Link className={styles.post} href={`/case-study/${post.caseStudyId}`}>
                  <span className={styles.postTitle}>{post.name}</span>
                  <span className={styles.postMeta}>
                    {dateFormat.format(new Date(post.date))}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="certifications"
          className={styles.section}
          aria-labelledby="certifications-heading"
        >
          <div className={styles.sectionHead}>
            <h2 id="certifications-heading" className={styles.sectionTitle}>
              Certifications
            </h2>
          </div>
          <ul className={styles.certs}>
            {certifications.map((certification) => (
              <li className={styles.certRow} key={certification.name}>
                <a
                  className={styles.certLink}
                  href={certification.url}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span className={styles.certName}>
                    {certification.short ?? certification.name}
                  </span>
                  <time
                    dateTime={certDateTime(certification.date)}
                    className={styles.certDate}
                  >
                    {certification.date}
                  </time>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className={styles.aboutSection}>
          <div className={styles.aboutGrid}>
            <p className={styles.aboutLabel}>A bit more context.</p>
            <div className={styles.aboutBody}>
              <p>
                I write case studies about the real work - the migrations that
                went sideways, the homelab that taught me more than any course,
                and the small tools I build to scratch an itch.
              </p>
              <p>
                Most of what I publish is a field note for my future self. If it
                helps you too, even better.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span className={styles.footerMark} aria-hidden="true">
          ✦
        </span>
        <span className={styles.footerText}>Ali Aljaffer · Riyadh</span>
        <span className={styles.footerLinks}>
          <a href="https://github.com/alialjaffer" rel="noreferrer" target="_blank">
            GitHub
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="https://linkedin.com/in/alialjaffer"
            rel="noreferrer"
            target="_blank"
          >
            LinkedIn
          </a>
          <span aria-hidden="true">·</span>
          <a href="/rss.xml">RSS</a>
        </span>
      </footer>
    </div>
  );
}