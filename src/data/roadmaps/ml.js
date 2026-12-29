import styles from '@/components/ResourcePage.module.css';

const crashCourse = 'https://developers.google.com/machine-learning/crash-course';
const cs231n = 'https://cs231n.stanford.edu/';

export default {
  slug: 'ml',
  division: 'Machine Learning',
  title: 'NJACK ML Fresher Roadmap',
  source: { href: '/roadmaps/ML%20Roadmap.md', label: 'Download Markdown', download: true },
  chapters: [
    {
      id: 'introduction',
      title: 'Introduction',
      content: (
        <>
          <p>
            This self-paced roadmap starts with Python and ends with an independent machine learning
            project. It assumes a background in calculus, linear algebra, and probability.
          </p>
          <p>
            Use each phase’s checklist to decide when to move on. If you already know the material,
            skip optional tutorials and use primary sources such as{' '}
            <a href="https://d2l.ai/">Dive into Deep Learning</a> and the CS231n assignments.
          </p>
          <h3>What you’ll learn</h3>
          <ol>
            <li>Vectorize array operations and predict NumPy broadcasting.</li>
            <li>Implement backpropagation and explain what autograd does.</li>
            <li>Train, evaluate, and diagnose small models in PyTorch.</li>
            <li>Build a project in NLP, computer vision, or reinforcement learning.</li>
          </ol>
        </>
      )
    },
    {
      id: 'python',
      title: 'Phase 1 · Python, NumPy, and math',
      content: (
        <>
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
          <h3>Before you move on</h3>
          <ul>
            <li>Write vectorized NumPy operations without manual loops.</li>
            <li>Predict whether two array shapes broadcast.</li>
          </ul>
        </>
      )
    },
    {
      id: 'neural-networks',
      title: 'Phase 2 · Neural network foundations',
      content: (
        <>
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
          <h3>Before you move on</h3>
          <ul>
            <li>Explain a forward pass and a backward pass.</li>
            <li>Implement backpropagation for a small computational graph.</li>
            <li>Explain which steps autograd automates.</li>
          </ul>
        </>
      )
    },
    {
      id: 'pytorch',
      title: 'Phase 3 · Practical deep learning with PyTorch',
      content: (
        <>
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
          <h3>Before you move on</h3>
          <ul>
            <li>Build, train, and evaluate an MLP and a CNN independently.</li>
            <li>Explain what convolution adds to a fully connected network.</li>
            <li>
              Spot overfitting from training and validation curves and name two ways to address it.
            </li>
          </ul>
        </>
      )
    },
    {
      id: 'specialization',
      title: 'Phase 4 · Specialization',
      content: (
        <>
          <p>Choose one direction for an independent project.</p>
          <h3>Natural language processing</h3>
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
          <h3>Computer vision</h3>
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
          <h3>Reinforcement learning</h3>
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
          <h3>References for any direction</h3>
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
          <h3>Before you finish</h3>
          <ul>
            <li>Complete a project in your chosen direction.</li>
            <li>Use the results to form your own hypotheses about what to try next.</li>
          </ul>
        </>
      )
    }
  ]
};
