const handbook = 'https://cses.fi/book/book.pdf';
const cses = 'https://cses.fi/problemset/';
const algorithms = 'https://cp-algorithms.com/';
const codeforcesEdu = 'https://codeforces.com/edu/courses';
const usaco = 'https://usaco.guide/';

const stages = {
  beginner: [
    [
      '800',
      'C++ basics',
      'Syntax, I/O, functions, and the STL. Practice with vectors, maps, sets, stacks, queues, pairs, and sorting.'
    ],
    [
      '800–1000',
      'Foundations',
      'Analyze Big-O complexity, use fast I/O, handle overflow, and practice GCD, LCM, and primes.'
    ],
    [
      '900–1100',
      'Basic data structures',
      'Work with arrays, strings, vectors, stacks, queues, prefix sums, and frequency maps.'
    ],
    [
      '1000–1300',
      'Basic algorithms',
      'Practice sorting, binary search on the answer, two pointers, sliding windows, difference arrays, and basic greedy reasoning.'
    ]
  ],
  intermediate: [
    [
      '1200–1400',
      'Introductory graph theory',
      'Represent graphs and practice BFS, DFS, connected components, flood fill, cycle detection, and bipartite checks.'
    ],
    [
      '1200–1500',
      'Number theory basics',
      'Study Euclid’s algorithm, modular arithmetic and exponentiation, sieves, factorization, and modular inverses.'
    ],
    [
      '1200–1600',
      'Greedy algorithms',
      'Try sorting-based greedy methods and interval scheduling. Use exchange arguments to justify your choices.'
    ],
    [
      '1400–1700',
      'Dynamic programming',
      'Work through 1D and 2D DP, knapsack, LIS, LCS, coin change, grids, and subsequences.'
    ],
    [
      '1500–1900',
      'Intermediate data structures',
      'Use union-find, Fenwick trees, segment trees with lazy propagation, and sparse tables.'
    ]
  ],
  advanced: [
    [
      '1600–2000',
      'Graph algorithms',
      'Study Dijkstra, Bellman–Ford, Floyd–Warshall, minimum spanning trees, topological sorting, DAG DP, and strongly connected components.'
    ],
    [
      '1600–2100',
      'String algorithms',
      'Compare hashing, KMP, the Z-function, tries, suffix arrays, and suffix automata.'
    ],
    [
      '1900–2400',
      'Advanced DP',
      'Study bitmask, digit, tree, and SOS DP, plus convex hull, divide and conquer, Knuth, and aliens trick optimizations.'
    ],
    [
      '2000–2600',
      'Advanced graph theory',
      'Practice binary lifting, Euler tours, heavy-light and centroid decomposition, max flow, min cut, matching, and 2-SAT.'
    ],
    [
      '2100+',
      'Combinatorics and number theory',
      'Study binomial coefficients, inclusion–exclusion, CRT, Fermat, Wilson, Lucas, Möbius inversion, FFT/NTT, matrix exponentiation, and generating functions.'
    ],
    [
      null,
      'Computational geometry',
      'Work with dot and cross products, orientation, convex hulls, line intersections, and sweep lines.'
    ],
    [null, 'Game theory', 'Practice Nim, Sprague–Grundy numbers, and game DP.'],
    [
      'ICPC',
      'ICPC-level topics',
      'Explore persistent structures, link-cut trees, suffix automata, min-cost max-flow, Li Chao trees, small-to-large merging, Mo’s algorithm, and DSU on trees.'
    ]
  ]
};

function StageList({ level, start }) {
  return (
    <ol start={start}>
      {stages[level].map(([rating, title, description]) => (
        <li key={title}>
          <strong>{title}</strong>
          {rating && ` · ${rating}`}
          <p>{description}</p>
        </li>
      ))}
    </ol>
  );
}

export default {
  slug: 'cp',
  division: 'Competitive Programming',
  title: 'Competitive Programming Roadmap',
  source: { href: '/roadmaps/CP%20Roadmap.pdf', label: 'Open original PDF' },
  chapters: [
    {
      id: 'introduction',
      title: 'Introduction and practice',
      content: (
        <>
          <p>
            This roadmap covers 17 stages from first C++ programs to ICPC-level topics. Use the
            Codeforces rating ranges to find problems slightly above what you can solve on your own.
          </p>
          <h3>How to practice</h3>
          <p>
            Work through problems in an archive to discover techniques. Join live or virtual
            contests to practice finding and implementing solutions under time pressure. After a
            contest, upsolve the problems you missed.
          </p>
          <p>
            When a problem stalls, reread the constraints and test small cases. Use only as much of
            the editorial as you need, then implement the solution yourself.
          </p>
          <h3>Start here</h3>
          <ol>
            <li>
              Work through chapters 1 and 2 of the{' '}
              <a href={handbook}>Competitive Programmer’s Handbook</a>.
            </li>
            <li>
              Solve ten 800-rated problems on <a href="https://codeforces.com/">Codeforces</a>.
            </li>
            <li>
              Work through <a href={cses}>CSES Introductory Problems</a> or the first tier of the{' '}
              <a href="https://www.tle-eliminators.com/cp-sheet">CP-31 sheet</a>.
            </li>
            <li>Try a Codeforces Division 3 or Division 4 round.</li>
          </ol>
        </>
      )
    },
    {
      id: 'beginner',
      title: 'Beginner · 800–1300',
      content: (
        <>
          <StageList level="beginner" start={0} />
          <h3>Read and practice</h3>
          <p>
            Start with{' '}
            <a href="https://usaco.guide/PAPS.pdf">Principles of Algorithmic Problem Solving</a>,
            then use the <a href={handbook}>Handbook</a> and{' '}
            <a href={codeforcesEdu}>Codeforces EDU</a> for search and two pointers. Practice with{' '}
            <a href={cses}>CSES</a> and{' '}
            <a href="https://earthshakira.github.io/a2oj-clientside/server/Ladders.html">
              A2OJ ladders
            </a>
            .
          </p>
        </>
      )
    },
    {
      id: 'intermediate',
      title: 'Intermediate · 1200–1900',
      content: (
        <>
          <StageList level="intermediate" start={4} />
          <h3>Read and practice</h3>
          <p>
            Use <a href={algorithms}>CP-Algorithms</a> and the <a href={usaco}>USACO Guide</a> for
            explanations. Solve{' '}
            <a href={cses}>CSES Graph Algorithms, Mathematics, and Range Queries</a> and work
            through the <a href="https://atcoder.jp/contests/dp">AtCoder Educational DP Contest</a>.
          </p>
        </>
      )
    },
    {
      id: 'advanced',
      title: 'Advanced and ICPC',
      content: (
        <>
          <StageList level="advanced" start={9} />
          <h3>Read and practice</h3>
          <p>
            Use <a href={algorithms}>CP-Algorithms</a>, the <a href={usaco}>USACO Guide</a>, and the{' '}
            <a href="https://codeforces.com/catalog">Codeforces tutorial catalog</a>. Practice with
            advanced strings and geometry in <a href={cses}>CSES</a>, Codeforces Division 1, AtCoder
            AGC, and past ICPC rounds.
          </p>
        </>
      )
    },
    {
      id: 'resources',
      title: 'Books and practice platforms',
      content: (
        <>
          <h3>Books</h3>
          <ul>
            <li>
              <a href={handbook}>Competitive Programmer’s Handbook</a> by Antti Laaksonen.
            </li>
            <li>
              <a href="https://usaco.guide/PAPS.pdf">Principles of Algorithmic Problem Solving</a>{' '}
              by Johan Sannemo.
            </li>
            <li>
              <a href="https://darrenyao.com/usacobook/cpp.pdf">USACO Book</a> by Darren Yao.
            </li>
            <li>
              Competitive Programming 3/4, Introduction to Algorithms, and Looking for a Challenge?
              for deeper study.
            </li>
          </ul>
          <h3>Practice and reference</h3>
          <ul>
            <li>
              <a href="https://codeforces.com/">Codeforces</a>, <a href={cses}>CSES</a>, and{' '}
              <a href="https://atcoder.jp/">AtCoder</a> for contests and exercises.
            </li>
            <li>
              <a href={usaco}>USACO Guide</a>, <a href={algorithms}>CP-Algorithms</a>, and{' '}
              <a href={codeforcesEdu}>Codeforces EDU</a> for structured topics.
            </li>
            <li>
              <a href="https://vjudge.net/">vjudge</a> for team practice and{' '}
              <a href="https://visualgo.net/">VisuAlgo</a> for algorithm visualizations.
            </li>
            <li>
              <a href="https://youkn0wwho.academy/topic-list">youkn0wwho Academy</a> and the{' '}
              <a href="https://github.com/lnishan/awesome-competitive-programming">
                competitive programming resource collection
              </a>{' '}
              for additional reading.
            </li>
          </ul>
          <h3>Other club roadmaps</h3>
          <ul>
            <li>
              <a href="https://pclub.in/roadmap/2024/07/21/cp-roadmap/">IIT Kanpur</a>,{' '}
              <a href="https://ancc-iitd.github.io/competitive-programming-resources/">IIT Delhi</a>
              , and{' '}
              <a href="https://iiit-programming-club.github.io/Resources/ResourceDump">
                IIIT Hyderabad
              </a>
              .
            </li>
            <li>
              <a href="https://wiki.wncc-iitb.org/index.php/Competitive_Programming">IIT Bombay</a>,{' '}
              <a href="https://coding-club-iitrpr.github.io/competitive/">IIT Ropar</a>,{' '}
              <a href="https://progclubiitm.com/">IIT Madras</a>, and{' '}
              <a href="http://pag.iitr.ac.in/">IIT Roorkee</a>.
            </li>
          </ul>
        </>
      )
    }
  ]
};
