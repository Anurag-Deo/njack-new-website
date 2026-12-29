const handbook = 'https://cses.fi/book/book.pdf';
const cses = 'https://cses.fi/problemset/';
const algorithms = 'https://cp-algorithms.com/';
const codeforcesEdu = 'https://codeforces.com/edu/courses';
const usaco = 'https://usaco.guide/';
const paps = 'https://usaco.guide/PAPS.pdf';
const graphTopics = 'https://codeforces.com/blog/entry/92820';
const a2oj = 'https://earthshakira.github.io/a2oj-clientside/server/Ladders.html';

// Reading and practice references for stages 0–16 in the original CP PDF.
const stageResources = [
  [
    [
      ['PAPS Chapter 2', paps],
      ['CPH Chapter 1', handbook]
    ],
    [['CF 4A, CF 1A, CSES 1068']]
  ],
  [[['CPH Chapter 2', handbook]], [['CSES Introductory Problems', cses], ['CF 800–1000']]],
  [
    [
      ['CPH', handbook],
      ['CP-Algorithms', algorithms]
    ],
    [['CSES Sorting & Searching', cses]]
  ],
  [
    [
      ['CPH Chapters 3–4', handbook],
      ['CF EDU (Binary Search, Two Pointers)', codeforcesEdu]
    ],
    [
      ['CSES', cses],
      ['A2OJ ladders', a2oj]
    ]
  ],
  [
    [
      ['CPH Chapters 11–12', handbook],
      ['CP-Algorithms', algorithms],
      ['Graph Topics for Beginners', graphTopics]
    ],
    [['CSES Graph', cses]]
  ],
  [
    [
      ['CP-Algorithms', algorithms],
      ['CPH Chapter 21', handbook]
    ],
    [['CSES Mathematics', cses], ['CF number theory 1200–1500']]
  ],
  [
    [
      ['CPH Chapter 6', handbook],
      ['USACO Guide', usaco]
    ],
    [['CF greedy 1200–1600']]
  ],
  [
    [
      ['CPH Chapter 7', handbook],
      ['AtCoder DP Editorial', 'https://codeforces.com/blog/entry/155078']
    ],
    [
      ['AtCoder DP A–Z', 'https://atcoder.jp/contests/dp'],
      ['CSES DP', cses]
    ]
  ],
  [
    [
      ['CF EDU (Segment Tree, DSU)', codeforcesEdu],
      ['CPH Chapter 9', handbook]
    ],
    [['CSES Range Queries', cses]]
  ],
  [
    [
      ['CP-Algorithms', algorithms],
      ['CPH Chapters 13–17', handbook]
    ],
    [['CSES Graph', cses], ['CF 1600–2000']]
  ],
  [
    [
      ['CP-Algorithms strings', algorithms],
      ['CF EDU Suffix Array', codeforcesEdu]
    ],
    [['CSES Strings', cses]]
  ],
  [
    [
      ['DP on Trees', 'https://codeforces.com/blog/entry/79857'],
      ['Tutorial compilation', 'https://codeforces.com/blog/entry/57282']
    ],
    [['CF 1900–2400']]
  ],
  [
    [
      ['CP-Algorithms', algorithms],
      ['USACO Guide Platinum', usaco]
    ],
    [['CF 2000–2600']]
  ],
  [
    [
      ['CP-Algorithms', algorithms],
      ['Generating Functions (zscoder)', 'https://codeforces.com/blog/entry/77468']
    ],
    [['CF 2100+']]
  ],
  [[['CP-Algorithms geometry', algorithms]], [['CF geometry'], ['CSES Geometry', cses]]],
  [
    [
      ['CP-Algorithms Sprague–Grundy', algorithms],
      ['CPH Chapter 25', handbook]
    ],
    [['CF games tag']]
  ],
  [
    [
      ['CP-Algorithms', algorithms],
      ['CF Catalog', 'https://codeforces.com/catalog']
    ],
    [['ICPC regional and World Finals archives, CF Div 1 D–F, AtCoder AGC']]
  ]
];

function References({ title, entries }) {
  return (
    <p>
      <strong>{title}</strong>{' '}
      {entries.map(([name, href], index) => (
        <span key={name}>
          {index > 0 && ' · '}
          {href ? <a href={href}>{name}</a> : name}
        </span>
      ))}
    </p>
  );
}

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
      {stages[level].map(([rating, title, description], index) => {
        const [read, solve] = stageResources[start + index];
        return (
          <li key={title}>
            <strong>{title}</strong>
            {rating && ` · ${rating}`}
            <p>{description}</p>
            <References title="Read" entries={read} />
            <References title="Solve" entries={solve} />
          </li>
        );
      })}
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
      content: <StageList level="beginner" start={0} />
    },
    {
      id: 'intermediate',
      title: 'Intermediate · 1200–1900',
      content: <StageList level="intermediate" start={4} />
    },
    {
      id: 'advanced',
      title: 'Advanced and ICPC',
      content: <StageList level="advanced" start={9} />
    },
    {
      id: 'resources',
      title: 'Resources',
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
              <a href="https://www.tle-eliminators.com/cp-sheet">CP-31 Sheet</a> and{' '}
              <a href={a2oj}>A2OJ Ladders</a>.
            </li>
            <li>
              <a href="https://vjudge.net/">vjudge</a> for team practice and{' '}
              <a href="https://visualgo.net/">VisuAlgo</a> for algorithm visualizations.
            </li>
            <li>
              <a href="https://youkn0wwho.academy/topic-list">youkn0wwho Academy</a>.
            </li>
          </ul>
          <h3>YouTube channels</h3>
          <ul>
            <li>
              <a href="https://www.youtube.com/errichto">Errichto</a>,{' '}
              <a href="https://www.youtube.com/@SecondThread">SecondThread</a>, and{' '}
              <a href="https://www.youtube.com/@ColinGalen">Colin Galen</a>.
            </li>
            <li>
              <a href="https://www.youtube.com/@WilliamLin168">William Lin</a>,{' '}
              <a href="https://www.youtube.com/@WilliamFiset-videos">William Fiset</a>, CodeNCode,
              and <a href="https://takeuforward.org/">Striver / take U forward</a>.
            </li>
            <li>Kartik Arora (DP), Abdul Bari, MIT OCW 6.006, and Algorithms Live!</li>
          </ul>
          <h3>Blog posts and tutorial compilations</h3>
          <ul>
            <li>
              <a href="https://codeforces.com/blog/entry/57282">All the good tutorials for CP</a>.
            </li>
            <li>
              <a href="https://codeforces.com/blog/entry/95106">The Ultimate Topic List</a> and its{' '}
              <a href="https://codeforces.com/blog/entry/129419">updated list</a>.
            </li>
            <li>
              <a href="https://codeforces.com/blog/entry/98806">Um_nik’s practice guide</a> and{' '}
              <a href="https://github.com/Errichto/youtube/wiki/How-to-practice%3F">
                Errichto’s practice guide
              </a>
              .
            </li>
            <li>
              <a href="https://codeforces.com/blog/entry/116371">How to Effectively Practice CP</a>,{' '}
              <a href="https://codeforces.com/blog/entry/111099">Gray to Blue Roadmap</a>, and{' '}
              <a href={graphTopics}>Graph Topics for Beginners</a>.
            </li>
            <li>
              <a href="https://github.com/lnishan/awesome-competitive-programming">
                awesome-competitive-programming
              </a>
              .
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
              </a>{' '}
              and its{' '}
              <a href="https://iiit-programming-club.github.io/ICPC-Camp/What-is-camp">
                inter-college ICPC Camp
              </a>
              .
            </li>
            <li>
              <a href="https://itc.gymkhana.iitb.ac.in/wncc/">IIT Bombay Seasons of Code</a>.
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
