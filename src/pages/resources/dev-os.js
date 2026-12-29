import ResourcePage from '@/components/ResourcePage';

const roadmapDoc =
  'https://docs.google.com/document/d/1SY5kqo0OaRjAICc_W0-xRf5EB2pFOmA984OldvHvyJQ';

export default function DevOS() {
  return (
    <ResourcePage
      division="Dev & OS"
      pageId="0aae496d07034e838d48d0b5fee0d449"
      roadmap={{
        title: 'Dev & OS Roadmaps',
        description: 'NJACK’s 2026 roadmaps for development and open source.',
        href: `${roadmapDoc}/edit?tab=t.0`,
        label: 'Open in Google Docs',
        embed: `${roadmapDoc}/preview`
      }}
    />
  );
}
