import ResourcePage from '@/components/ResourcePage';
import styles from '@/components/ResourcePage.module.css';

export default function ML() {
  return (
    <ResourcePage
      division="Machine Learning"
      pageId="3ff8b67a1e0c4611bd334a4612202906"
      roadmap={{
        title: 'NJACK ML Fresher Roadmap',
        description: 'A self-paced path from Python fundamentals to a first independent ML project.',
        href: '/roadmaps/ML%20Roadmap.md',
        label: 'Download full roadmap',
        download: true
      }}
    >
      <section className={styles.path} aria-labelledby="ml-learning-path">
        <h2 id="ml-learning-path">Learning path</h2>
        <ol className={styles.phases}>
          <li>
            <h3>Python, NumPy, and math</h3>
            <p>Practice vectorized operations and broadcasting with the <a href="https://cs231n.github.io/python-numpy-tutorial/">CS231n NumPy tutorial</a>.</p>
          </li>
          <li>
            <h3>Neural networks</h3>
            <p>Learn forward and backward passes, then implement backpropagation with <a href="https://www.youtube.com/watch?v=VMj-3S1tku0">Karpathy’s micrograd lesson</a>.</p>
          </li>
          <li>
            <h3>PyTorch</h3>
            <p>Start with the <a href="https://docs.pytorch.org/tutorials/beginner/deep_learning_60min_blitz.html">PyTorch 60-Minute Blitz</a>, then train and evaluate an MLP and a CNN.</p>
          </li>
          <li>
            <h3>Specialization</h3>
            <p>Choose natural language processing, computer vision, or reinforcement learning and build an independent project.</p>
          </li>
        </ol>
      </section>
    </ResourcePage>
  );
}
