import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import Flow from "../../Components/Flow";
import Layout from "../../Components/Layout";
import projects from "../../data/projects";
import { SITE } from "../../lib/site-config";
import styles from "../../styles/Case.module.css";

const RampDemo = dynamic(() => import("../../Components/RampDemo"));

export default function Project({ slug }) {
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const url = `${SITE.url}/works/${slug}`;
  const wide = project.gallery[0].width > project.gallery[0].height;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      description: project.seoDescription,
      url,
      image: `${SITE.url}/og/${slug}.jpg`,
      keywords: project.stack.join(", "),
      author: {
        "@type": "Person",
        "@id": `${SITE.url}/#person`,
        name: SITE.name,
        url: `${SITE.url}/`,
      },
      sameAs: project.links.map((link) => link.href),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: project.title, item: url },
      ],
    },
  ];

  return (
    <Layout
      title={project.seoTitle}
      description={project.seoDescription}
      path={`/works/${slug}`}
      card={slug}
      cardAlt={`${project.title}: ${project.line}`}
      jsonLd={jsonLd}
    >
      <article style={{ "--project": project.color, "--on-project": project.onColor }}>
        <header className={styles.top}>
          <div className="wrap">
            <h1>{project.title}</h1>
            <div className={styles.lead}>
              <div>
                <p>{project.line}</p>
                <p>{project.summary}</p>
              </div>
              <div>
                <p style={{ font: "inherit" }}>{project.role}</p>
                <p style={{ margin: 0 }}>{project.dates}</p>
              </div>
            </div>
            <div className={styles.actions}>
              {project.links.map((link) => (
                <a className="button" href={link.href} key={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </header>

        {project.reports ? (
          <section className={`wrap ${styles.block}`}>
            <h2>{project.reportsTitle}</h2>
            <div className={styles.reports}>
              {project.reports.map((report) => (
                <details key={report.claim}>
                  <summary>{report.claim}</summary>
                  <dl>
                    <div>
                      <dt>What code checked</dt>
                      <dd>{report.checked}</dd>
                    </div>
                    <div>
                      <dt>What the reviewer said</dt>
                      <dd>{report.reviewer}</dd>
                    </div>
                    <div>
                      <dt>Verdict</dt>
                      <dd>
                        <strong data-rejected={!report.proven}>
                          {report.proven ? "Proven" : "Disputed, so not reported as a bug"}
                        </strong>
                      </dd>
                    </div>
                  </dl>
                </details>
              ))}
            </div>
            <p className={styles.key}>{project.reportsNote}</p>
          </section>
        ) : project.videos ? (
          <section className={`wrap ${styles.block} ${styles.withVideos}`}>
            <h2>{project.videosTitle}</h2>
            <div className={styles.videos}>
              {project.videos.map((video) => (
                <figure key={video.src}>
                  <video
                    src={video.src}
                    poster={video.poster}
                    controls
                    playsInline
                    preload="none"
                    width={720}
                    height={1280}
                    aria-label={video.caption}
                  />
                  <figcaption>{video.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : project.demo ? (
          <section className={`wrap ${styles.block}`}>
            <h2>Try the maths</h2>
            <RampDemo />
          </section>
        ) : (
          <div className={`wrap ${styles.media} ${styles.cover}`}>
            <Image {...project.cover} alt={project.cover.alt} sizes="(max-width: 1328px) 92vw, 1200px" priority />
          </div>
        )}

        {project.results ? (
          <section className={`wrap ${styles.block}`}>
            <h2>What changed</h2>
            <table className={styles.table}>
              <thead>
                <tr>
                  {(project.resultsColumns || ["Measure", "Before", "After"]).map((c) => (
                    <th scope="col" key={c}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {project.results.map((row) => (
                  <tr key={row.measure + row.before}>
                    <th scope="row">{row.measure}</th>
                    <td>{row.before}</td>
                    <td>{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {project.resultsNote ? <p className={styles.key}>{project.resultsNote}</p> : null}
          </section>
        ) : null}

        {project.flow ? (
          <section className={`wrap ${styles.block}`}>
            <h2>How it works</h2>
            <Flow columns={project.flow.columns} gates={project.flow.gates} note={project.flow.key} />
          </section>
        ) : null}

        {project.notes ? (
          <section className={`wrap ${styles.block}`}>
            <h2>{project.notesTitle}</h2>
            <div className={styles.notes}>
              {project.notes.map((note) => (
                <div key={note.title}>
                  <h3>{note.title}</h3>
                  <p>{note.text}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section className={`wrap ${styles.block}`}>
          <h2>What it looks like</h2>
          <div className={styles.gallery} data-wide={wide}>
            {project.gallery.map((shot) => (
              <div key={shot.src}>
                <Image
                  {...shot}
                  alt={shot.alt}
                  sizes={wide ? "(max-width: 600px) 92vw, 46vw" : "(max-width: 860px) 46vw, 30vw"}
                />
              </div>
            ))}
          </div>
        </section>

        <section className={`wrap ${styles.block}`}>
          <h2>Built with</h2>
          <p className={styles.stack}>{project.stack.join(", ")}</p>
        </section>
      </article>

      <Link href={`/works/${next.slug}`} className={styles.next} style={{ "--project": next.color, "--on-project": next.onColor }}>
          <span className="wrap">
            Next project
            <strong>{next.title}</strong>
          </span>
        </Link>
    </Layout>
  );
}

export async function getStaticPaths() {
  return { paths: projects.map(({ slug }) => ({ params: { slug } })), fallback: false };
}

export async function getStaticProps({ params }) {
  return { props: { slug: params.slug } };
}
