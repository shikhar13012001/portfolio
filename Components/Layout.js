import Link from "next/link";
import { NextSeo } from "next-seo";
import { SITE } from "../lib/site-config";
import styles from "../styles/Site.module.css";

// `card` is the file name in /public/og, built by `npm run og`.
export default function Layout({
  children,
  title,
  description = SITE.description,
  path = "/",
  card = "home",
  jsonLd = [],
  noindex = false,
}) {
  const url = `${SITE.url}${path}`;
  const pageTitle = title ? SITE.titleTemplate.replace("%s", title) : SITE.defaultTitle;
  return (
    <>
      <NextSeo
        title={pageTitle}
        description={description}
        canonical={noindex ? undefined : url}
        noindex={noindex}
        openGraph={{
          url,
          title: pageTitle,
          description,
          type: "website",
          site_name: SITE.name,
          locale: SITE.locale,
          images: [
            { url: `${SITE.url}/og/${card}.jpg`, width: 1200, height: 630, alt: title || SITE.name },
          ],
        }}
        twitter={{
          handle: SITE.twitterHandle,
          site: SITE.twitterHandle,
          cardType: "summary_large_image",
        }}
      />
      {jsonLd.map((block) => (
        <script
          key={block["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}

      <a className="button skip" href="#main">
        Skip to content
      </a>
      <header className={styles.header}>
        <div className={`wrap ${styles.bar}`}>
          <Link href="/">
            <a className={styles.name}>Shikhar Gupta</a>
          </Link>
          <nav className={styles.nav} aria-label="Main">
            <Link href="/#projects">
              <a>Work</a>
            </Link>
            <Link href="/#experience">
              <a className={styles.optional}>Experience</a>
            </Link>
            <Link href="/#contact">
              <a>Contact</a>
            </Link>
            <a href={SITE.resume}>Resume</a>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className={styles.footer}>
        <div className={`wrap ${styles.bar}`}>
          <p>Shikhar Gupta, Bengaluru</p>
          <nav className={styles.nav} aria-label="Profiles">
            <a href={SITE.socials.github}>GitHub</a>
            <a href={SITE.socials.linkedin}>LinkedIn</a>
            <a href={SITE.socials.twitter}>X</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
