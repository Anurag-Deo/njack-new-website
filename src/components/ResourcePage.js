import Head from 'next/head';
import Link from 'next/link';
import { Footer, Header } from '@/components';
import SourceRoadmapText from '@/components/SourceRoadmapText';
import styles from './ResourcePage.module.css';

export default function ResourcePage({ division, documents, activeId }) {
  const document = documents.find(({ id }) => id === activeId);
  const { title, pdf, html, excerpt, source, sourceLabel = 'Open original' } = document;
  const base = `/resources/${division}/`;

  return (
    <>
      <Head>
        <title>{`NJACK | ${title}`}</title>
      </Head>
      <Header selected="Resources" />
      <section className={styles.resources} aria-labelledby="resource-title">
        {documents.length > 1 && (
          <nav className={styles.documents} aria-label="Dev & OS documents">
            {documents.map(({ id, title: documentTitle }) => (
              <Link
                key={id}
                href={id === 'index' ? base : `${base}${id}/`}
                aria-current={id === activeId ? 'page' : undefined}
              >
                {id === 'index' ? 'Index' : documentTitle}
              </Link>
            ))}
          </nav>
        )}
        <div className={styles.documentHeader}>
          <h1 id="resource-title">{title}</h1>
          <a
            className={styles.sourceLink}
            href={source}
            download={html ? true : undefined}
            target={html ? undefined : '_blank'}
            rel={html ? undefined : 'noopener noreferrer'}
          >
            {sourceLabel}
          </a>
        </div>
        {pdf && <iframe className={styles.viewer} src={`${pdf}#view=FitH`} title={title} />}
        {html && <SourceRoadmapText html={html} />}
        {excerpt && <blockquote className={styles.sourceText}>{excerpt}</blockquote>}
      </section>
      <Footer />
    </>
  );
}
