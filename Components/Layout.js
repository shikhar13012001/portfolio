import Head from "next/head";
import Link from "next/link";
import { SITE } from "../lib/site-config";
import styles from "../styles/Site.module.css";

// `card` is the file name in /public/og, built by `npm run og`.
export default function Layout({
  children,
  title,
  description = SITE.description,
  path = "/",
  card = "home",
  cardAlt = "Shikhar Gupta builds the checks that make AI output safe to ship.",
  jsonLd = [],
  noindex = false,
}) {
  const url = `${SITE.url}${path}`;
  const pageTitle = title ? SITE.titleTemplate.replace("%s", title) : SITE.defaultTitle;
  const image = `${SITE.url}/og/${card}.jpg`;
  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={description} />
        <meta
          name="robots"
          content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}
        />
        {noindex ? null : <link rel="canonical" href={url} />}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE.name} />
        <meta property="og:locale" content={SITE.locale} />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={cardAlt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content={SITE.twitterHandle} />
        <meta name="twitter:creator" content={SITE.twitterHandle} />
        {jsonLd.map((block) => (
          <script
            key={block["@type"]}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(block).replace(/</g, "\\u003c") }}
          />
        ))}
      </Head>

      <a className="button skip" href="#main">
        Skip to content
      </a>
      <header className={styles.header}>
        <div className={`wrap ${styles.bar}`}>
          <Link href="/" className={styles.name}>Shikhar Gupta</Link>
          <nav className={styles.nav} aria-label="Main">
            <Link href="/#projects">Work</Link>
            <Link href="/#experience" className={styles.optional}>Experience</Link>
            <Link href="/#contact">Contact</Link>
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
