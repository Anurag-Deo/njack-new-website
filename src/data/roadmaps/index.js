import mlMarkdown from './sources/ml.json';

const cpPdf = '/roadmaps/CP%20Roadmap.pdf';
const googleDocs = 'https://docs.google.com/document/d';
const googleDrive = 'https://drive.google.com/file/d';

const roadmaps = {
  cp: {
    oldChapterIds: ['beginner', 'intermediate', 'advanced', 'resources'],
    documents: [
      {
        id: 'index',
        title: 'Competitive Programming Roadmap',
        pdf: cpPdf,
        source: cpPdf
      }
    ]
  },
  ml: {
    oldChapterIds: ['python', 'neural-networks', 'pytorch', 'specialization'],
    documents: [
      {
        id: 'index',
        title: 'NJACK ML Fresher Roadmap',
        html: mlMarkdown,
        source: '/roadmaps/ML%20Roadmap.md',
        sourceLabel: 'Download original Markdown'
      }
    ]
  },
  'cyber-security': {
    oldChapterIds: ['computer-fundamentals', 'internet-and-web', 'bootcamp-format'],
    documents: [
      {
        id: 'index',
        title: 'CSEC Hello World 2026',
        excerpt: "Welcome to NJACK's cybersecurity bootcamp for freshers at IIT Patna.",
        source: 'https://github.com/Njack-IITP/CSEC-HELLO-WORLD-2026',
        sourceLabel: 'Open original on GitHub'
      }
    ]
  },
  'dev-os': {
    documents: [
      {
        id: 'index',
        title: 'Dev & OS Roadmaps',
        pdf: '/roadmaps/dev-os-index.pdf',
        source: `${googleDocs}/1SY5kqo0OaRjAICc_W0-xRf5EB2pFOmA984OldvHvyJQ/edit?tab=t.0`
      },
      {
        id: 'web-development',
        title: 'Web Dev',
        pdf: '/roadmaps/dev-os-web.pdf',
        source: `${googleDocs}/1tU9mQ8USQZgluFVdAoKSgMkSXAYII4guCmMxBC48CQ8/edit?usp=sharing`
      },
      {
        id: 'app-development',
        title: 'App Dev',
        pdf: '/roadmaps/dev-os-app.pdf',
        source: `${googleDrive}/1m_OIblmtfaHZ1EF1qjDNTa5AMoWzwTEF/view?usp=drivesdk`
      },
      {
        id: 'ar-vr',
        title: 'AR/VR',
        pdf: '/roadmaps/dev-os-ar-vr.pdf',
        source: `${googleDrive}/1uPJf1n7AqvgMKZ7SjdZ8AHOflOuTfUXR/view?usp=drivesdk`
      },
      {
        id: 'game-development',
        title: 'Game Dev',
        pdf: '/roadmaps/dev-os-game.pdf',
        source: `${googleDocs}/1rhHCy8XIHHrSnsIs05PXwNplgCcS8ds7vOLEV1TUDkE/edit?usp=sharing`
      },
      {
        id: 'open-source',
        title: 'Open Source',
        pdf: '/roadmaps/dev-os-open-source.pdf',
        source: `${googleDrive}/1_X9Nrq8iGWPuu3xWejcTWx6JCD-0a3Gj/view?usp=drive_link`
      }
    ]
  }
};

export default roadmaps;
