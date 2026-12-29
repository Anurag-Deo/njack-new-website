import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Footer, Header } from '@/components';
import styles from './ResourcePage.module.css';

function readProgress(key) {
  try {
    const saved = JSON.parse(window.localStorage.getItem(key));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function ResourcePage({ roadmap, chapterIndex }) {
  const { slug, division, title, source, chapters } = roadmap;
  const storageKey = `njack:roadmap:${slug}`;
  const [completed, setCompleted] = useState([]);
  const chapter = chapters[chapterIndex];
  const isComplete = completed.includes(chapter.id);
  const finishedCount = chapters.filter(({ id }) => completed.includes(id)).length;
  const chapterUrl = (index) =>
    index === 0 ? `/resources/${slug}/` : `/resources/${slug}/${chapters[index].id}/`;

  useEffect(() => {
    const syncProgress = (event) => {
      if (!event || event.key === storageKey || event.key === null) {
        setCompleted(readProgress(storageKey));
      }
    };
    syncProgress();
    window.addEventListener('storage', syncProgress);
    return () => window.removeEventListener('storage', syncProgress);
  }, [storageKey]);

  function toggleCompletion() {
    let next;
    try {
      const saved = readProgress(storageKey);
      next = saved.includes(chapter.id)
        ? saved.filter((id) => id !== chapter.id)
        : [...saved, chapter.id];
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      next = isComplete ? completed.filter((id) => id !== chapter.id) : [...completed, chapter.id];
    }
    setCompleted(next);
  }

  return (
    <>
      <Head>
        <title>{`NJACK | ${chapter.title} · ${division}`}</title>
      </Head>
      <Header selected="Resources" />
      <div className={styles.resources}>
        <div className={styles.divisionHeader}>
          <h1>{title}</h1>
          <a
            className={styles.sourceLink}
            href={source.href}
            download={source.download}
            target={source.download ? undefined : '_blank'}
            rel={source.download ? undefined : 'noopener noreferrer'}
          >
            {source.label}
          </a>
        </div>
        <div className={styles.layout}>
          <nav className={styles.contents} aria-label="Roadmap chapters">
            <div className={styles.progress}>
              <h2>Chapters</h2>
              <progress aria-label="Roadmap progress" max={chapters.length} value={finishedCount} />
              <p aria-live="polite">
                {finishedCount} of {chapters.length} complete
              </p>
            </div>
            <ol>
              {chapters.map(({ id, title: chapterTitle }, index) => (
                <li key={id}>
                  <Link
                    href={chapterUrl(index)}
                    aria-current={chapterIndex === index ? 'page' : undefined}
                    className={styles.chapterLink}
                  >
                    <span className={styles.chapterNumber} aria-hidden="true">
                      {completed.includes(id) ? '✓' : index + 1}
                    </span>
                    {chapterTitle}
                    {completed.includes(id) && <span className={styles.srOnly}> (complete)</span>}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <article className={styles.chapter} aria-labelledby="chapter-title">
            <header className={styles.chapterHeader}>
              <p>
                Chapter {chapterIndex + 1} of {chapters.length}
              </p>
              <h2 id="chapter-title">{chapter.title}</h2>
            </header>
            <div className={styles.chapterBody}>{chapter.content}</div>
            <footer className={styles.chapterFooter}>
              <button
                type="button"
                className={styles.completeButton}
                aria-pressed={isComplete}
                onClick={toggleCompletion}
              >
                {isComplete ? '✓ Completed' : 'Mark as complete'}
              </button>
              <nav className={styles.chapterPager} aria-label="Previous and next chapters">
                {chapterIndex > 0 && (
                  <Link href={chapterUrl(chapterIndex - 1)} rel="prev">
                    <span>← Previous</span>
                    {chapters[chapterIndex - 1].title}
                  </Link>
                )}
                {chapterIndex < chapters.length - 1 && (
                  <Link href={chapterUrl(chapterIndex + 1)} rel="next">
                    <span>Next →</span>
                    {chapters[chapterIndex + 1].title}
                  </Link>
                )}
              </nav>
            </footer>
          </article>
        </div>
      </div>
      <Footer />
    </>
  );
}
