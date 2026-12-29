import styles from './ResourcePage.module.css';

export default function SourceRoadmapText({ html }) {
  // Only use the sanitized, checked-in markup converted from the original roadmaps.
  return <div className={styles.sourceText} dangerouslySetInnerHTML={{ __html: html }} />;
}
