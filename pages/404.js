import Link from "next/link";
import Layout from "../Components/Layout";
import styles from "../styles/Home.module.css";

export default function NotFound() {
  return (
    <Layout title="Page not found" path="/404" noindex>
      <div className={`wrap ${styles.hero}`} style={{ minHeight: "70vh" }}>
        <h1>There’s no page at this address.</h1>
        <div className={styles.intro}>
          <p>It may have moved when the site was rebuilt. The projects are all on the homepage.</p>
          <Link href="/#projects">
            <a className="button primary">See the work</a>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
