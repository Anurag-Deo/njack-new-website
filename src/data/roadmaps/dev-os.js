import SourceRoadmapText from '@/components/SourceRoadmapText';
import styles from '@/components/ResourcePage.module.css';
import docs from './sources/dev-docs.json';
import pdfResources from './sources/dev-pdf-resources.json';

const guides = {
  web: 'https://docs.google.com/document/d/1tU9mQ8USQZgluFVdAoKSgMkSXAYII4guCmMxBC48CQ8/edit?usp=sharing',
  app: 'https://drive.google.com/file/d/1m_OIblmtfaHZ1EF1qjDNTa5AMoWzwTEF/view?usp=drivesdk',
  xr: 'https://drive.google.com/file/d/1uPJf1n7AqvgMKZ7SjdZ8AHOflOuTfUXR/view?usp=drivesdk',
  game: 'https://docs.google.com/document/d/1rhHCy8XIHHrSnsIs05PXwNplgCcS8ds7vOLEV1TUDkE/edit?usp=sharing',
  openSource:
    'https://drive.google.com/file/d/1_X9Nrq8iGWPuu3xWejcTWx6JCD-0a3Gj/view?usp=drive_link'
};

function GuideLink({ href }) {
  return (
    <p>
      <a href={href}>Open the original guide</a>
    </p>
  );
}

function PdfResourceList({ phases, href }) {
  return (
    <>
      <GuideLink href={href} />
      {phases.map(({ title, goal, links }) => (
        <details className={styles.sourceGroup} key={title}>
          <summary>{title}</summary>
          <p>{goal}</p>
          <ul>
            {links.map(({ label, href: resourceHref }) => (
              <li key={`${label}-${resourceHref}`}>
                <a href={resourceHref}>{label}</a>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </>
  );
}

export default {
  slug: 'dev-os',
  division: 'Dev & OS',
  title: 'Development & Open Source Roadmaps',
  source: {
    href: 'https://docs.google.com/document/d/1SY5kqo0OaRjAICc_W0-xRf5EB2pFOmA984OldvHvyJQ/edit?tab=t.0',
    label: 'Open source index'
  },
  chapters: [
    {
      id: 'introduction',
      title: 'Choose a development track',
      content: <SourceRoadmapText html={docs.introduction} />
    },
    {
      id: 'web-development',
      title: 'Web development',
      content: (
        <>
          <GuideLink href={guides.web} />
          <SourceRoadmapText html={docs.web} />
        </>
      )
    },
    {
      id: 'app-development',
      title: 'App development',
      content: <PdfResourceList phases={pdfResources.app} href={guides.app} />
    },
    {
      id: 'ar-vr',
      title: 'Augmented and virtual reality',
      content: <PdfResourceList phases={pdfResources.xr} href={guides.xr} />
    },
    {
      id: 'game-development',
      title: 'Game development',
      content: (
        <>
          <GuideLink href={guides.game} />
          <SourceRoadmapText html={docs.game} />
        </>
      )
    },
    {
      id: 'open-source',
      title: 'Open source',
      content: (
        <>
          <GuideLink href={guides.openSource} />
          <h3>Phase 0 · Understanding Open Source Mechanics</h3>
          <p>
            Week 1 covers open-source governance, software licensing, and community collaboration.
          </p>
          <h3>Phase 1 · Git, GitHub &amp; Terminal Dominance</h3>
          <p>Weeks 2–6 cover command-line version control, SSH authentication, and rebasing.</p>
          <h3>Phase 2 · Internal Hackathons &amp; Upstream Contributions</h3>
          <p>
            Weeks 7–14 cover working in existing codebases, writing fixes, and taking changes
            through peer review.
          </p>
          <h3>Phase 3 · Containerization &amp; Cloud Infrastructure</h3>
          <p>
            Weeks 15–22 cover packaging and orchestrating containerized apps with Docker, Compose,
            and Kubernetes.
          </p>
          <h3>Phase 4 · GSoC, LFX &amp; Global Programs Track</h3>
          <p>
            From week 23, the guide covers Google Summer of Code, LFX Mentorship, and the MLH
            Fellowship.
          </p>
          <h3>Engineering Culture &amp; Best Practices</h3>
          <p>
            The guide closes with advice on searching existing docs and issues, sharing formatted
            code and logs, filing detailed bug reports, and practicing regularly.
          </p>
        </>
      )
    }
  ]
};
