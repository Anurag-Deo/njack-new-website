import ResourcePage from '@/components/ResourcePage';
import roadmaps from '@/data/roadmaps';

export function getStaticPaths() {
  const paths = Object.entries(roadmaps).flatMap(([division, { documents, oldChapterIds = [] }]) =>
    [...documents.map(({ id }) => id), ...oldChapterIds].map((id) => ({
      params: { division, chapter: id === 'index' ? [] : [id] }
    }))
  );
  return { paths, fallback: false };
}

export function getStaticProps({ params }) {
  const { division, chapter = [] } = params;
  if (!Object.hasOwn(roadmaps, division) || chapter.length > 1) return { notFound: true };

  const { documents, oldChapterIds = [] } = roadmaps[division];
  const id = chapter[0] ?? 'index';
  const activeId = oldChapterIds.includes(id) ? 'index' : id;
  if (!documents.some((document) => document.id === activeId)) return { notFound: true };

  return { props: { division, activeId } };
}

export default function Roadmap({ division, activeId }) {
  return (
    <ResourcePage
      division={division}
      documents={roadmaps[division].documents}
      activeId={activeId}
    />
  );
}
