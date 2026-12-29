import { useState } from 'react';
import Head from 'next/head';
import { Footer, Header } from '@/components';
import { NotionPage } from '@/components/NotionPage';
import 'react-notion-x/src/styles.css';
import { useNotionPage } from '@/lib/notion';
import styles from './ResourcePage.module.css';

export default function ResourcePage({ division, roadmap, pageId, children }) {
  const [showNotion, setShowNotion] = useState(false);
  const { data: pageData, error } = useNotionPage(showNotion ? pageId : null);

  return (
    <>
      <Head>
        <title>{`NJACK | ${division} Resources`}</title>
      </Head>
      <Header selected="Resources" />
      <div className={styles.resources}>
        <h1>{division} Resources</h1>
        <section className={styles.roadmap} aria-labelledby="roadmap-title">
          <div className={styles.roadmapHeader}>
            <div>
              <h2 id="roadmap-title">{roadmap.title}</h2>
              <p>{roadmap.description}</p>
            </div>
            <a
              className={styles.roadmapLink}
              href={roadmap.href}
              download={roadmap.download}
              target={roadmap.download ? undefined : '_blank'}
              rel={roadmap.download ? undefined : 'noopener noreferrer'}
            >
              {roadmap.label}
              {!roadmap.download && <span aria-hidden="true"> ↗</span>}
            </a>
          </div>
          {roadmap.embed && (
            <iframe
              className={styles.document}
              title={roadmap.title}
              src={roadmap.embed}
              loading="lazy"
            />
          )}
          {children}
        </section>
        <details
          className={styles.additional}
          onToggle={(event) => {
            if (event.currentTarget.open) setShowNotion(true);
          }}
        >
          <summary>More {division} resources on Notion</summary>
          {pageData ? (
            <div className={styles.notion}>
              <NotionPage recordMap={pageData} embedded />
            </div>
          ) : error ? (
            <p className={styles.status}>
              The Notion resources are temporarily unavailable.{' '}
              <a href={`https://www.notion.so/${pageId}`}>Open the original Notion page</a>.
            </p>
          ) : showNotion ? (
            <p className={styles.status} role="status">
              Loading Notion resources…
            </p>
          ) : null}
        </details>
      </div>
      <Footer />
    </>
  );
}
