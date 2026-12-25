import Image from "next/image";
import Link from "next/link";
import Clip from "../Components/Clip";
import LogoStrip from "../Components/LogoStrip";
import Gate from "../Components/Gate";
import Layout from "../Components/Layout";
import profile from "../data/profile";
import projects from "../data/projects";
import { SITE } from "../lib/site-config";
import styles from "../styles/Home.module.css";

const person = {
  "@type": "Person",
  "@id": `${SITE.url}/#person`,
  name: SITE.name,
  url: `${SITE.url}/`,
  image: `${SITE.url}${SITE.profileImage}`,
  description: SITE.description,
  email: SITE.email,
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: "American Express" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "IIIT Gwalior" },
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  knowsAbout: ["AI agents", "Developer tools", "Backend systems", "Record linkage", "Test generation"],
  sameAs: Object.values(SITE.socials),
};
const jsonLd = [
  { "@context": "https://schema.org", "@type": "ProfilePage", url: `${SITE.url}/`, mainEntity: person },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: `${SITE.url}/`,
    author: { "@id": `${SITE.url}/#person` },
  },
];

const colours = (project) => ({ "--project": project.color, "--on-project": project.onColor });

export default function Home() {
  const features = projects.slice(0, 2);
  const pair = projects.slice(2, 4);
  return (
    <Layout jsonLd={jsonLd}>
      <div className={`wrap ${styles.hero}`}>
        <h1>{profile.headline}</h1>
        <div className={styles.intro}>
          <p>{profile.intro}</p>
          <div className={styles.actions}>
            <a className="button primary" href="#projects">
              See the work
            </a>
            <a className="button" href={SITE.resume} download="Shikhar-Gupta-Resume.pdf">
              Download resume
            </a>
          </div>
        </div>
      </div>

      <Gate />

      <section className={`wrap ${styles.section}`}>
        <h2>The same idea in four systems</h2>
        <table className={styles.checks}>
          <thead>
            <tr>
              <th scope="col">System</th>
              <th scope="col">What gets generated</th>
              <th scope="col">What checks it</th>
              <th scope="col">When it fails</th>
            </tr>
          </thead>
          <tbody>
            {profile.checks.map((row) => (
              <tr key={row.system}>
                <th scope="row">
                  {row.system}
                  <small>{row.context}</small>
                </th>
                <td data-label="What gets generated">{row.generates}</td>
                <td data-label="What checks it">{row.checks}</td>
                <td data-label="When it fails">{row.failure}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="projects" className={styles.work}>
        <div className="wrap">
          <h2 className={styles.workTitle}>Things I’ve built on my own</h2>
        </div>
        {features.map((feature) => (
          <article className={styles.block} style={colours(feature)} key={feature.slug}>
            <div className={`wrap ${styles.feature}`}>
              <div>
                <h3>
                  <Link href={`/works/${feature.slug}`}>{feature.title}</Link>
                </h3>
                <p className={styles.line}>{feature.line}</p>
                <p className={styles.more}>{feature.summary}</p>
                <Link href={`/works/${feature.slug}`} className="button">How {feature.title} works</Link>
              </div>
              {feature.preview ? (
                <Clip {...feature.preview} />
              ) : (
                <Image {...feature.cover} alt={feature.cover.alt} sizes="(max-width: 800px) 90vw, 560px" />
              )}
            </div>
          </article>
        ))}
        <div className={styles.pair}>
          {pair.map((project) => (
            <article className={styles.block} style={colours(project)} key={project.slug}>
              <div>
                <h3>
                  <Link href={`/works/${project.slug}`}>{project.title}</Link>
                </h3>
                <p className={styles.line}>{project.line}</p>
                <p className={styles.more}>{project.summary}</p>
                <Link href={`/works/${project.slug}`} className="button">How {project.title} works</Link>
              </div>
              <div className={styles.shot}>
                <Image {...project.cover} alt={project.cover.alt} sizes="(max-width: 800px) 90vw, 45vw" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className={`wrap ${styles.section}`}>
        <h2>Experience</h2>
        {profile.experience.map((job) => (
          <article className={styles.job} key={job.company}>
            <header>
              <h3>{job.company}</h3>
              <p>{job.role}</p>
              <p>{job.dates}</p>
              <p>{job.place}</p>
              <p className={styles.jobStack}>{job.stack.join(", ")}</p>
              {job.project ? (
                <Link href={`/works/${job.project}`}>More about {job.company}</Link>
              ) : null}
            </header>
            <ul>
              {job.points.map((point) => (
                <li key={point.name}>
                  <strong>{point.name}</strong>
                  {point.text}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className={styles.section}>
        <div className="wrap">
          <h2>Skills and tools</h2>
        </div>
        <LogoStrip />
        <dl className={`wrap ${styles.facts}`}>
          {profile.background.map((fact) => (
            <div key={fact.name}>
              <dt>{fact.name}</dt>
              <dd>{fact.href ? <a href={fact.href}>{fact.text}</a> : fact.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="contact" className={styles.contactBand}>
        <div className={`wrap ${styles.contact}`}>
          <div>
            <h2>Get in touch</h2>
            <p>
              Hiring for AI tools, agents or backend work, or want to talk through one of these
              systems? Write to me.
            </p>
            <a className={styles.email} href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </div>
          <form
            className={styles.form}
            action="https://getform.io/f/ebec9532-ea83-4728-9a06-26dc8aba0bc1"
            method="POST"
          >
            <label>
              Name
              <input name="name" autoComplete="name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" spellCheck={false} required />
            </label>
            <label>
              Message
              <textarea name="message" required />
            </label>
            <button className="button" type="submit">
              Send message
            </button>
            <p style={{ margin: 0, fontSize: "1rem" }}>
              Getform delivers this to my inbox. I only use it to reply to you.
            </p>
          </form>
        </div>
      </section>
    </Layout>
  );
}
