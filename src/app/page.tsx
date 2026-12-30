import Link from "next/link";
import { Fragment } from "react";
import { postIcons } from "@/data/post-icons";
import { contactData } from "@/data/profile";
import { getPostLinks } from "@/lib/posts";
import { profilePage } from "@/lib/seo";
import JsonLd from "./components/JsonLd";
import styles from "./lamp/lamp.module.css";

const youtube = contactData.find((c) => c.label === "YouTube")?.value;

export default function HomePage() {
  return (
    <main id="main-content" className={styles.home}>
      <JsonLd data={profilePage} />
      <p className={styles.role}>
        Platform engineer @ <a href="https://azm.com">AZM</a>
      </p>
      <p className={styles.sentence}>
        I also write <Link href="/archive/">articles</Link> and make{" "}
        <a href={youtube}>videos</a> about platform engineering and cloud computing. My
        latest articles are{" "}
        {getPostLinks()
          .slice(0, 2)
          .map(({ id, short }, i) => {
            const Icon = postIcons[id];
            return (
              <Fragment key={id}>
                {i > 0 && " and "}
                <Link href={`/article/${id}/`} className={styles.latest}>
                  {Icon && <Icon aria-hidden="true" />}
                  <span>{short}</span>
                </Link>
              </Fragment>
            );
          })}
        .
      </p>
    </main>
  );
}
