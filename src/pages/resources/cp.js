import ResourcePage from '@/components/ResourcePage';

const pdf = '/roadmaps/CP%20Roadmap.pdf';

export default function CP() {
  return (
    <ResourcePage
      division="Competitive Programming"
      pageId="a1e6cd22c5924c268eac02de0531d52e"
      roadmap={{
        title: 'Competitive Programming Roadmap',
        description:
          'A rating-based practice path, from getting started through advanced contests.',
        href: pdf,
        label: 'Open PDF separately',
        embed: `${pdf}#view=FitH`
      }}
    />
  );
}
