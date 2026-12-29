import ResourcePage from '@/components/ResourcePage';
import styles from '@/components/ResourcePage.module.css';

const crashCourse = 'https://developers.google.com/machine-learning/crash-course';
const cs231n = 'https://cs231n.stanford.edu/';

export default function ML() {
  return (
    <ResourcePage
      division="Machine Learning"
      pageId="3ff8b67a1e0c4611bd334a4612202906"
      roadmap={{
        title: 'NJACK ML Fresher Roadmap',
        description:
          'A self-paced path from Python fundamentals to a first independent ML project.',
        href: '/roadmaps/ML%20Roadmap.md',
        label: 'Download Markdown',
        download: true
      }}
    >
      <div className={styles.roadmapBody}>
        <nav className={styles.contentSection} aria-labelledby="ml-learning-path">
          <h3 id="ml-learning-path">Learning path</h3>
          <p>
            The roadmap assumes familiarity with calculus, linear algebra, and probability. Use each
            phase’s checklist to decide when to move on.
          </p>
          <ol>
            <li>
              <a href="#python">Python, NumPy, and math</a>
            </li>
            <li>
              <a href="#neural-networks">Neural network foundations</a>
            </li>
            <li>
              <a href="#pytorch">Practical deep learning with PyTorch</a>
            </li>
            <li>
              <a href="#specialization">Specialization</a>
            </li>
          </ol>
        </nav>

        <section className={styles.contentSection} aria-labelledby="python">
          <h3 id="python">Phase 1. Python, NumPy, and math</h3>
          <ul>
            <li>
              Work through the{' '}
              <a href="https://cs231n.github.io/python-numpy-tutorial/">
                CS231n Python/NumPy tutorial
              </a>{' '}
              and its array and broadcasting exercises.
            </li>
            <li>
              Start with the data and models modules of{' '}
              <a href={crashCourse}>Google’s ML Crash Course</a>.
            </li>
          </ul>
          <details className={styles.optional}>
            <summary>Optional Python and math refreshers</summary>
            <p>Pick one Python course if you need more practice.</p>
            <ul>
              <li>
                <a href="https://www.py4e.com/">Python for Everybody</a> for a thorough
                introduction.
              </li>
              <li>
                <a href="https://cs50.harvard.edu/python">CS50P</a> for a course with problem sets.
              </li>
              <li>
                <a href="https://automatetheboringstuff.com/">Automate the Boring Stuff</a> for
                small projects.
              </li>
              <li>
                For math, try <a href="https://www.3blue1brown.com/">3Blue1Brown</a>’s series on
                linear algebra and calculus.
              </li>
            </ul>
          </details>
          <h4>Before you move on</h4>
          <ul>
            <li>Write vectorized NumPy operations without manual loops.</li>
            <li>Predict whether two array shapes broadcast.</li>
          </ul>
        </section>

        <section className={styles.contentSection} aria-labelledby="neural-networks">
          <h3 id="neural-networks">Phase 2. Neural network foundations</h3>
          <ul>
            <li>
              <a href="https://www.cs.cmu.edu/~ninamf/courses/601sp15/lectures.shtml">
                CMU’s classical ML lectures
              </a>{' '}
              cover the fundamentals.
            </li>
            <li>
              <a href="https://www.3blue1brown.com/topics/neural-networks">
                3Blue1Brown’s neural network series
              </a>{' '}
              visualizes how networks learn.
            </li>
            <li>
              Read chapters 1 and 2 of{' '}
              <a href="http://neuralnetworksanddeeplearning.com/">
                Michael Nielsen’s Neural Networks and Deep Learning
              </a>
              .
            </li>
            <li>
              Use{' '}
              <a href="https://www.youtube.com/watch?v=VMj-3S1tku0">Karpathy’s micrograd lesson</a>{' '}
              to implement backpropagation. Review classes, recursion, and closures first.
            </li>
          </ul>
          <h4>Before you move on</h4>
          <ul>
            <li>Explain a forward pass and a backward pass.</li>
            <li>Implement backpropagation for a small computational graph.</li>
            <li>Explain which steps autograd automates.</li>
          </ul>
        </section>

        <section className={styles.contentSection} aria-labelledby="pytorch">
          <h3 id="pytorch">Phase 3. Practical deep learning with PyTorch</h3>
          <ul>
            <li>
              Start with the{' '}
              <a href="https://docs.pytorch.org/tutorials/beginner/deep_learning_60min_blitz.html">
                PyTorch 60-Minute Blitz
              </a>{' '}
              for tensors, autograd, modules, and optimizers.
            </li>
            <li>
              Reimplement a linear regression model with <code>nn.Linear</code> and compare it with
              your NumPy version.
            </li>
            <li>Train and evaluate a small MLP on MNIST or FashionMNIST.</li>
            <li>
              Study image classification and CNNs in modules 1 and 2 of <a href={cs231n}>CS231n</a>.
              Rebuild your first classifier as a CNN after module 2.
            </li>
            <li>Train a CNN on CIFAR-10 to practice tuning the learning rate and batch size.</li>
            <li>
              Finish the remaining modules in <a href={crashCourse}>Google’s ML Crash Course</a>.
            </li>
          </ul>
          <h4>Before you move on</h4>
          <ul>
            <li>Build, train, and evaluate an MLP and a CNN independently.</li>
            <li>Explain what convolution adds to a fully connected network.</li>
            <li>
              Spot overfitting from training and validation curves and name two ways to address it.
            </li>
          </ul>
        </section>

        <section className={styles.contentSection} aria-labelledby="specialization">
          <h3 id="specialization">Phase 4. Specialization</h3>
          <p>Choose one direction for an independent project.</p>
          <h4>Natural language processing</h4>
          <ul>
            <li>
              Study attention with{' '}
              <a href="https://jalammar.github.io/illustrated-transformer/">
                The Illustrated Transformer
              </a>
              .
            </li>
            <li>
              Apply it with the{' '}
              <a href="https://huggingface.co/learn/nlp-course">Hugging Face NLP course</a>.
            </li>
            <li>
              Continue Karpathy’s Zero to Hero series from makemore through building a GPT model.
            </li>
          </ul>
          <h4>Computer vision</h4>
          <ul>
            <li>
              Continue <a href={cs231n}>CS231n</a> for localization, detection, segmentation, and
              generative models.
            </li>
            <li>
              Explore object detection in the{' '}
              <a href="https://docs.ultralytics.com/">Ultralytics YOLO docs</a>.
            </li>
          </ul>
          <h4>Reinforcement learning</h4>
          <ul>
            <li>
              Practice bandits, MDPs, and Q-learning in a small environment such as{' '}
              <a href="https://gymnasium.farama.org/">Gymnasium</a> FrozenLake.
            </li>
            <li>
              Use the{' '}
              <a href="http://incompleteideas.net/book/the-book-2nd.html">
                Sutton and Barto textbook
              </a>{' '}
              and <a href="https://www.davidsilver.uk/teaching/">David Silver’s lectures</a> as
              references.
            </li>
            <li>
              After PyTorch, use <a href="https://spinningup.openai.com/">OpenAI Spinning Up</a> as
              a deep RL reference and try training a DQN on CartPole.
            </li>
          </ul>
          <h4>References for any direction</h4>
          <ul>
            <li>
              <a href="https://d2l.ai/">Dive into Deep Learning</a> is a reference to revisit after
              the core phases.
            </li>
            <li>
              <a href="https://course.fast.ai/">fast.ai</a> offers a project-first approach once you
              have those foundations.
            </li>
          </ul>
          <h4>Before you finish</h4>
          <ul>
            <li>Complete a project in your chosen direction.</li>
            <li>Use the results to form your own hypotheses about what to try next.</li>
          </ul>
        </section>
      </div>
    </ResourcePage>
  );
}
