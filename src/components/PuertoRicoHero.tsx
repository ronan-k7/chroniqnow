import Image from "next/image";
import Link from "next/link";
import { articleTimestamp } from "@/lib/articleDates";
import { articlePath } from "@/lib/categories";
import type { Article } from "@/types/homepage";
import styles from "./PuertoRicoHero.module.css";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

function StoryDate({ date }: Pick<Article, "date">) {
  const timestamp = articleTimestamp(date);
  if (!Number.isFinite(timestamp)) return null;
  return <time dateTime={new Date(timestamp).toISOString().slice(0, 10)}>{dateFormat.format(timestamp)}</time>;
}

function StoryImage({ article, lead = false }: { article: Article; lead?: boolean }) {
  // The adjacent headline is already the accessible name of this link.
  return (
    <Image
      src={article.image}
      alt=""
      fill
      priority={lead}
      sizes={lead ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 12vw, 28vw"}
      className={styles.photo}
      style={{ objectPosition: article.imagePosition || "center" }}
    />
  );
}

export default function PuertoRicoHero({ articles }: { articles: Article[] }) {
  const [lead, ...others] = articles;
  if (!lead) return null;

  return (
    <section aria-label="Puerto Rico" className={styles.section}>
      <div className={others.length >= 3 ? styles.grid : styles.stack}>
        <Link className={styles.hero} href={articlePath(lead)} aria-labelledby="puerto-rico-lead">
          <div className={styles.cover}><StoryImage article={lead} lead /></div>
          <div className={styles.copy}>
            <div className={styles.meta}>
              <span>{lead.contentLabel && lead.contentLabel !== "News" ? lead.contentLabel : "Top story"}</span>
              <StoryDate date={lead.date} />
            </div>
            <h2 id="puerto-rico-lead">{lead.title}</h2>
            {lead.shortdescription && <p>{lead.shortdescription}</p>}
          </div>
        </Link>

        {others.length > 0 && (
          <ul className={styles.stories}>
            {others.map((item) => (
              <li key={articlePath(item)}>
                <Link className={styles.story} href={articlePath(item)}>
                  <div className={styles.thumb}><StoryImage article={item} /></div>
                  <div>
                    <h2>{item.title}</h2>
                    <div className={styles.details}>
                      {item.contentLabel && item.contentLabel !== "News" && <strong>{item.contentLabel}</strong>}
                      <StoryDate date={item.date} />
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
