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

const contact = [
  {label: 'x', value: '@K4R4NX', href: 'https://x.com/K4R4NX'},
  {label: 'linkedin', value: 'mrunalkaran', href: 'https://www.linkedin.com/in/mrunalkaran'},
  {label: 'discord', value: 'k4r4nx'},
];

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title="Home" description={siteConfig.tagline}>
      <main className={styles.wrap}>
        <pre className={styles.banner} role="img" aria-label={siteConfig.title}>{BANNER}</pre>
        <p className={styles.prompt}>
          <span className={styles.user}>k4r4nx@lab</span>:<span className={styles.path}>~</span>$ whoami
        </p>
        <h1 className={styles.tagline}>detection engineer</h1>

        <p className={styles.prompt}>
          <span className={styles.user}>k4r4nx@lab</span>:<span className={styles.path}>~</span>$ cat about.txt
        </p>
        <div className={styles.about}>
          <p>I work on Windows detection, mostly kernel telemetry and ETW. I like knowing exactly what the OS saw before trusting an alert.</p>
          <p>AFK, I'm usually at a coffee shop or a car meet.</p>
        </div>

        <p className={styles.prompt}>
          <span className={styles.user}>k4r4nx@lab</span>:<span className={styles.path}>~</span>$ cat contact.txt
        </p>
        <dl className={styles.contact}>
          {contact.map((c) => (
            <React.Fragment key={c.label}>
              <dt>{c.label}</dt>
              <dd>{c.href ? <Link href={c.href} className={styles.link}>{c.value}</Link> : c.value}</dd>
            </React.Fragment>
          ))}
        </dl>

        <p className={styles.prompt}>
          <span className={styles.user}>k4r4nx@lab</span>:<span className={styles.path}>~</span>${' '}
          <Link to="/blog/" className={styles.cd}>cd blog/</Link>
          <span className={styles.cursor} aria-hidden="true" />
        </p>
      </main>
    </Layout>
  );
}
