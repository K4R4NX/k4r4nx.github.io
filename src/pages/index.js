import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './index.module.css';

const BANNER = String.raw`
 _     _  _           _  _
| | __| || |   _ __  | || |   _ __  __  __
| |/ /| || |_ | '__| | || |_ | '_ \ \ \/ /
|   < |__   _|| |    |__   _|| | | | >  <
|_|\_\   |_|  |_|       |_|  |_| |_|/_/\_\
`;

const sections = [
  {to: '/blog/', color: 'cyan', title: 'Blog', text: 'Research write-ups and notes on kernel internals, ETW and EDR, newest first.'},
  {to: '/blog/tags/', needsPosts: true, color: 'pink', title: 'Topics', text: 'Browse posts by topic: windows, etw, edr, kernel and more.'},
  {href: 'https://github.com/k4r4nx', color: 'yellow', title: 'GitHub', text: 'Proof-of-concepts and tools from the posts.'},
];

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title="Home" description={siteConfig.tagline}>
      <main className={styles.wrap}>
        <pre className={styles.banner} role="img" aria-label={siteConfig.title}>{BANNER}</pre>
        <p className={styles.prompt}>
          <span className={styles.user}>k4r4nx@research</span>:<span className={styles.path}>~</span>$ whoami
        </p>
        <h1 className={styles.tagline}>{siteConfig.tagline}</h1>

        <div className={styles.cards}>
          {sections.filter((s) => !s.needsPosts || siteConfig.customFields.hasPosts).map((s) => (
            <Link key={s.title} to={s.to} href={s.href} className={`${styles.card} ${styles[s.color]}`}>
              <span className={styles.cardTitle}>{s.title} →</span>
              <span className={styles.cardText}>{s.text}</span>
            </Link>
          ))}
        </div>
      </main>
    </Layout>
  );
}
