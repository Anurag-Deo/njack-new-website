import ResourcePage from '@/components/ResourcePage';
import roadmaps from '@/data/roadmaps';

export function getStaticPaths() {
  const paths = Object.values(roadmaps).flatMap(({ slug, chapters }) =>
    chapters.map(({ id }, index) => ({
      params: { division: slug, chapter: index === 0 ? [] : [id] }
    }))
  );
  return { paths, fallback: false };
}

export function getStaticProps({ params }) {
  const { division, chapter = [] } = params;
  const roadmap = roadmaps[division];
  if (!roadmap || chapter.length > 1) return { notFound: true };

  const chapterIndex = chapter.length
    ? roadmap.chapters.findIndex(({ id }) => id === chapter[0])
    : 0;
  if (chapterIndex < 0) return { notFound: true };

  return { props: { division, chapterIndex } };
}

export default function Roadmap({ division, chapterIndex }) {
  return <ResourcePage key={division} roadmap={roadmaps[division]} chapterIndex={chapterIndex} />;
}
