import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>xcxc</h1>
          <p>
            Minimal Next.js app deployed on Vercel. This landing page is the
            starting point for the xcxc project.
          </p>
        </div>
        <div className={styles.ctas}>
          <a className={styles.primary} href="#get-started">
            Get Started
          </a>
          <a
            className={styles.secondary}
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Next.js Docs
          </a>
        </div>
      </main>
    </div>
  );
}
