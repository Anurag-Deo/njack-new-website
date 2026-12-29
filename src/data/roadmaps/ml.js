import SourceRoadmapText from '@/components/SourceRoadmapText';
import chapters from './sources/ml.json';

export default {
  slug: 'ml',
  division: 'Machine Learning',
  title: 'NJACK ML Fresher Roadmap',
  source: { href: '/roadmaps/ML%20Roadmap.md', label: 'Download Markdown', download: true },
  chapters: chapters.map(({ html, ...chapter }) => ({
    ...chapter,
    content: <SourceRoadmapText html={html} />
  }))
};
