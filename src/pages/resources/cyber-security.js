import ResourcePage from '@/components/ResourcePage';
import styles from '@/components/ResourcePage.module.css';

export default function CyberSecurity() {
  return (
    <ResourcePage
      division="Cyber Security"
      pageId="59ca205b36174d0aa7c9e2d86a6680f8"
      roadmap={{
        title: 'CSEC Hello World 2026',
        description: 'NJACK’s introductory cybersecurity bootcamp for IIT Patna freshers.',
        href: 'https://github.com/Njack-IITP/CSEC-HELLO-WORLD-2026',
        label: 'Open on GitHub'
      }}
    >
      <div className={styles.roadmapBody}>
        <section className={styles.contentSection} aria-labelledby="csec-tracks">
          <h3 id="csec-tracks">Learning tracks</h3>
          <dl className={styles.tracks}>
            <div>
              <dt>Computers</dt>
              <dd>
                Start with the command line, how programs run, and how operating systems organize
                memory.
              </dd>
            </div>
            <div>
              <dt>Internet</dt>
              <dd>
                Study networking, how the web works, and the fundamentals of web security and
                digital forensics.
              </dd>
            </div>
          </dl>
          <p>The tracks run in parallel and come together for a final team challenge.</p>
        </section>
      </div>
    </ResourcePage>
  );
}
