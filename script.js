/* ---------- helpers ---------- */
const a = (href, t) =>
  `<a href="${href}" target="_blank" rel="noopener">${t}</a>`;
const yt = (id, t) => a(`https://www.youtube.com/watch?v=${id}`, t);
const lgt = (t) =>
  `${a("https://quii.gitbook.io/learn-go-with-tests", "Learn Go with Tests")} — ${t}`;
const pre = (p) => (t) => p + t;
const LG = pre("Let's Go — ");
const LGF = pre("Let's Go Further — ");
const CR = pre("Croft, Engineering Mathematics — ");
const R = pre("Riley, Hobson &amp; Bence, Mathematical Methods — ");
const YF = pre("Young &amp; Freedman, University Physics — ");
const S = pre("Stein, Discrete Mathematics for Computer Scientists — ");
const SW = pre("Sedgewick, Algorithms — ");
const CA = pre("CS:APP — ");
const lc = (...t) => t.map((x) => "LC " + x);

const SANDLER = [
  [1, "A Minimal Compiler", 2],
  [2, "Unary Operators", 1],
  [3, "Binary Operators", 2],
  [4, "Logical and Relational Operators", 2],
  [5, "Local Variables", 2],
  [6, "if Statements and Conditional Expressions", 1],
  [7, "Compound Statements", 1],
  [8, "Loops", 2],
  [9, "Functions", 2],
  [10, "File Scope Variables and Storage-Class Specifiers", 2],
  [11, "Long Integers", 1],
  [12, "Unsigned Integers", 1],
  [13, "Floating-Point Numbers", 2],
  [14, "Pointers", 2],
  [15, "Arrays and Pointer Arithmetic", 2],
  [16, "Characters and Strings", 2],
  [17, "Dynamic Memory Allocation", 2],
  [18, "Structures", 2],
  [19, "Optimizing TACKY Programs", 1],
  [20, "Register Allocation", 1],
].flatMap(([n, t, parts]) => {
  const p = `Sandler, Writing a C Compiler — Ch. ${n}: ${t}`;
  return parts === 1 ? [p] : [p + " I", p + " II"];
});

/* Young & Freedman, University Physics — split across blocks */
const YF_MECHANICS = [
  YF(
    "Ch. 1–2: Units, Physical Quantities, and Vectors; Motion Along a Straight Line",
  ),
  YF(
    "Ch. 3: Motion in Two or Three Dimensions (Projectile Motion; Motion in a Circle; Relative Velocity)",
  ),
  YF(
    "Ch. 4: Newton's Laws of Motion (Force and Interactions; Mass and Weight; Free-Body Diagrams)",
  ),
  YF(
    "Ch. 5: Applying Newton's Laws (Equilibrium; Dynamics of Particles; Friction; Circular Motion)",
  ),
  YF(
    "Ch. 6: Work and Kinetic Energy (Work–Energy Theorem; Varying Forces; Power)",
  ),
  YF(
    "Ch. 7: Potential Energy and Energy Conservation (Gravitational and Elastic; Conservative Forces; Energy Diagrams)",
  ),
  YF(
    "Ch. 8: Momentum, Impulse, and Collisions (Conservation of Momentum; Elastic Collisions; Center of Mass; Rocket Propulsion)",
  ),
  YF(
    "Ch. 9: Rotation of Rigid Bodies (Angular Velocity and Acceleration; Rotational Energy; Moment of Inertia)",
  ),
  YF(
    "Ch. 10: Dynamics of Rotational Motion (Torque; Angular Momentum; Gyroscopes and Precession)",
  ),
  YF(
    "Ch. 11: Equilibrium and Elasticity (Center of Gravity; Stress, Strain, and Elastic Moduli)",
  ),
  YF(
    "Ch. 12: Fluid Mechanics (Pressure; Buoyancy; Bernoulli's Equation; Viscosity and Turbulence)",
  ),
  YF(
    "Ch. 13: Gravitation (Newton's Law of Gravitation; Satellites; Kepler's Laws; Black Holes)",
  ),
  YF(
    "Ch. 14: Periodic Motion (Simple Harmonic Motion; Pendulums; Damped and Forced Oscillations; Resonance)",
  ),
];
const YF_WAVES_THERMO_EM = [
  YF(
    "Ch. 15: Mechanical Waves (Mathematical Description of a Wave; Superposition; Standing Waves; Normal Modes)",
  ),
  YF(
    "Ch. 16: Sound and Hearing (Intensity; Interference; Beats; Doppler Effect; Shock Waves)",
  ),
  YF(
    "Ch. 17: Temperature and Heat (Thermal Expansion; Calorimetry; Heat Transfer)",
  ),
  YF(
    "Ch. 18: Thermal Properties of Matter (Equations of State; Kinetic-Molecular Model; Heat Capacities)",
  ),
  YF(
    "Ch. 19: The First Law of Thermodynamics (Work and Heat; Thermodynamic Processes; Ideal Gas)",
  ),
  YF(
    "Ch. 20: The Second Law of Thermodynamics (Heat Engines; Carnot Cycle; Entropy)",
  ),
  YF(
    "Ch. 21: Electric Charge and Electric Field (Coulomb's Law; Field Calculations; Dipoles)",
  ),
  YF("Ch. 22: Gauss's Law"),
  YF(
    "Ch. 23: Electric Potential (Potential Energy; Equipotential Surfaces; Potential Gradient)",
  ),
  YF("Ch. 24: Capacitance and Dielectrics"),
  YF("Ch. 25: Current, Resistance, and Electromotive Force"),
  YF("Ch. 26: Direct-Current Circuits (Kirchhoff's Rules; R-C Circuits)"),
  YF("Ch. 27: Magnetic Field and Magnetic Forces"),
  YF(
    "Ch. 28: Sources of Magnetic Field (Current Element; Ampere's Law; Magnetic Materials)",
  ),
  YF(
    "Ch. 29: Electromagnetic Induction (Faraday's Law; Lenz's Law; Displacement Current and Maxwell's Equations)",
  ),
  YF(
    "Ch. 30: Inductance (Mutual and Self-Inductance; R-L, L-C and L-R-C Circuits)",
  ),
  YF(
    "Ch. 31: Alternating Current (Phasors; Reactance; Resonance; Transformers)",
  ),
  YF(
    "Ch. 32: Electromagnetic Waves (Maxwell's Equations; Plane and Sinusoidal Waves; Energy and Momentum)",
  ),
];
const YF_OPTICS = [
  YF(
    "Ch. 33: The Nature and Propagation of Light (Reflection and Refraction; Polarization; Huygens's Principle)",
  ),
  YF(
    "Ch. 34: Geometric Optics (Mirrors; Refraction at Surfaces; Thin Lenses; Optical Instruments)",
  ),
  YF(
    "Ch. 35–36: Interference; Diffraction (Thin Films; Single Slit; Diffraction Grating; Resolving Power)",
  ),
];
const YF_MODERN = [
  YF("Ch. 37: Relativity"),
  YF(
    "Ch. 38–39: Photons: Light Waves Behaving as Particles; Particles Behaving as Waves",
  ),
  YF(
    "Ch. 40: Quantum Mechanics (Schrödinger Equation; Particle in a Box; Tunneling; Harmonic Oscillator)",
  ),
  YF(
    "Ch. 41: Atomic Structure (Hydrogen Atom; Electron Spin; Exclusion Principle)",
  ),
  YF(
    "Ch. 42: Molecules and Condensed Matter (Molecular Bonds; Energy Bands; Semiconductors)",
  ),
  YF("Ch. 43–44: Nuclear Physics; Particle Physics and Cosmology"),
];

/* ---------- curriculum ----------
   Each section lists its maths and code sessions separately.
   Session IDs are generated and the two strands are woven together evenly. */
const DATA = [
  {
    n: 1,
    icon: "🧭",
    title: "Algebra, Calculus, Mechanics, Go & Frontend",
    gate: "A deployed full-stack app. The Go API from Let's Go Further is wired to a TanStack Start + Tailwind front end. It lists, filters, sorts and paginates records. Sign-up, activation and login work. Actions show or hide by permission. CORS and errors are handled cleanly. It runs on a phone against the deployed API. Croft chapters 1–13 and Young &amp; Freedman chapters 1–14 (mechanics) worked through with exercises.",
    sections: [
      {
        title: "Phase 1 — Croft pairs with Go",
        math: [
          CR(
            "Ch. 1: Review of Algebraic Techniques I (1.1–1.4): Laws of Indices; Number Bases; Polynomial Equations",
          ),
          CR(
            "Ch. 1: Review of Algebraic Techniques II (1.5–1.8): Algebraic Fractions; Inequalities; Partial Fractions; Summation Notation",
          ),
          CR(
            "Ch. 2: Engineering Functions I (2.1–2.3): Numbers and Intervals; Basic Concepts of Functions",
          ),
          CR(
            "Ch. 2: Engineering Functions II (2.4): Review of Some Common Engineering Functions and Techniques",
          ),
          CR("Ch. 3: The Trigonometric Functions"),
          CR("Ch. 4: Coordinate Systems"),
          CR("Ch. 5: Discrete Mathematics"),
          CR("Ch. 6: Sequences and Series"),
          CR("Ch. 7: Vectors"),
          CR(
            "Ch. 8: Matrix Algebra I (8.1–8.9): Operations; Special Matrices; Inverses; Determinants; Simultaneous Equations",
          ),
          CR(
            "Ch. 8: Matrix Algebra II (8.10–8.14): Gaussian Elimination; Eigenvalues and Eigenvectors; Electrical Networks; Iterative Techniques",
          ),
          CR("Ch. 9: Complex Numbers"),
          CR("Ch. 10: Differentiation"),
          CR("Ch. 11: Techniques of Differentiation"),
          CR("Ch. 12: Applications of Differentiation"),
        ],
        code: [
          yt("yyUHQIec83I", "Golang Tutorial for Beginners | Full Go Course"),
          LG("Ch. 1–2: Introduction; Foundations"),
          LG(
            "Ch. 3–4: Configuration and Error Handling; Database-Driven Responses",
          ),
          LG("Ch. 5–6: Dynamic HTML Templates; Middleware"),
          LG("Ch. 7–8: Processing Forms; Stateful HTTP"),
          LG("Ch. 9–10: Server and Security Improvements; User Authentication"),
          LG("Ch. 11–12: Using Request Context; File Embedding"),
          LG("Ch. 13–14: Testing; Conclusion"),
          LGF("Ch. 1–3: Introduction; Getting Started; Sending JSON Responses"),
          LGF("Ch. 4–6: Parsing JSON Requests; Database Setup; SQL Migrations"),
          LGF(
            "Ch. 7–9: CRUD Operations; Advanced CRUD; Filtering, Sorting, and Pagination",
          ),
          LGF(
            "Ch. 10–12: Rate Limiting; Graceful Shutdown; User Model Setup and Registration",
          ),
          LGF("Ch. 13–15: Sending Emails; User Activation; Authentication"),
          LGF(
            "Ch. 16–18: Permission-Based Authorization; Cross-Origin Requests; Metrics",
          ),
          LGF(
            "Ch. 19–21: Building, Versioning, and Quality Control; Deployment and Hosting; Appendices",
          ),
        ],
      },
      {
        title: "Phase 2 — Croft and mechanics pair with the frontend",
        math: [CR("Ch. 13: Integration"), ...YF_MECHANICS.slice(0, 5)],
        code: [
          yt("9aTRnV6g0eQ", "Learn React With This One Project"),
          yt("Hu1dtgK_CkU", "React Query Tutorial 2026 (TanStack v5 + Router)"),
          yt(
            "Ab01W6h4Giw",
            "TanStack Router - How to Become a Routing God in React",
          ),
          yt(
            "qSR6UeSKnT0",
            "The Ultimate React Form Architecture (TanStack Form + Zod + Shadcn)",
          ),
          yt(
            "yP4k5fsPMqs",
            "Full Stack App EP 02: Frontend Setup for React App (Without Framework)",
          ),
        ],
      },
      {
        title: "Phase 3 — Finale",
        math: YF_MECHANICS.slice(5),
        code: [
          lgt(
            "Part 1: Hello World, Integers, Iteration, Arrays &amp; Slices, Structs, Pointers &amp; Errors, Maps",
          ),
          lgt(
            "Part 2: Dependency Injection, Mocking, Concurrency, Select, Reflection, Sync, Generics",
          ),
          lgt(
            "Part 3: Acceptance Tests, HTTP Server, Command-Line, WebSockets, Error Types, Contexts, Files, Templates",
          ),
        ],
      },
      {
        title: "Gate build",
        code: [
          "Gate build — Scaffold and connect to the API",
          "Gate build — List, filter, sort, and paginate",
          "Gate build — Auth and permissions",
          "Gate build — Error handling, deploy, and phone test",
        ],
      },
      {
        title: "LeetCode",
        code: lc(
          "Arrays &amp; Hashing 1",
          "Two Pointers 1",
          "Sliding Window 1",
          "Binary Search 1",
          "Stack 1",
          "Linked List 1",
          "Trees 1",
          "Heap 1",
        ),
      },
    ],
  },
  {
    n: 2,
    icon: "🧩",
    title: "Discrete Mathematics & Algorithms",
    gate: "A data-structures and algorithms library built from Sedgewick, with unit tests and a README on trade-offs. Stein problems for chapters 1–6 worked through.",
    sections: [
      {
        title: null,
        math: [
          S(
            "3.1: Equivalence and Implication (Truth Tables; DeMorgan's Laws; Implication; If and Only If)",
          ),
          S(
            "3.2: Variables and Quantifiers (Universes; Quantifiers; Standard Notation; Proving Quantified Statements)",
          ),
          S(
            "3.3: Inference (Modus Ponens; Rules of Inference; Contrapositive; Proof by Contradiction)",
          ),
          S(
            "1.1: Basic Counting (Sum Principle; Product Principle; Two-Element Subsets)",
          ),
          S(
            "1.2: Lists, Permutations, and Subsets (Bijection Principle; k-Element Permutations; Counting Subsets)",
          ),
          S(
            "1.3: Binomial Coefficients (Pascal's Triangle; Binomial Theorem; Labeling and Trinomial Coefficients)",
          ),
          S(
            "1.4: Relations (What Is a Relation?; Functions as Relations; Properties; Equivalence Relations; Partial and Total Orders)",
          ),
          S(
            "1.5: Using Equivalence Relations in Counting (Symmetry Principle; Quotient Principle; Multisets; k-Element Multisets)",
          ),
          S(
            "2.1: Cryptography and Modular Arithmetic (Private-Key; Public-Key; Arithmetic Modulo n; Addition and Multiplication mod n)",
          ),
          S(
            "2.2: Inverses and Greatest Common Divisors (Inverses mod n; Euclid's GCD Algorithm; Extended GCD; Computing Inverses)",
          ),
          S(
            "2.3: The RSA Cryptosystem I (Exponentiation mod n; Rules of Exponents; Fermat's Little Theorem)",
          ),
          S(
            "2.3: The RSA Cryptosystem II (The RSA Cryptosystem; Chinese Remainder Theorem)",
          ),
          S(
            "2.4: Details of the RSA Cryptosystem (Exponentiation in Practice; How Hard Is Factoring?; Finding Large Primes)",
          ),
          S(
            "4.1: Mathematical Induction (Smallest Counterexamples; Principle; Strong Induction; Structural Induction)",
          ),
          S(
            "4.2: Recursion, Recurrences, and Induction (Recursion; First-Order Linear Recurrences; Iterating; Geometric Series)",
          ),
          S(
            "4.3: Growth Rates I (Divide and Conquer Algorithms; Recursion Trees)",
          ),
          S("4.3: Growth Rates II (Three Different Behaviors)"),
          S(
            "4.4: The Master Theorem (Master Theorem; Extending the Master Theorem)",
          ),
          S(
            "4.5: More General Kinds of Recurrences (Recurrence Inequalities; Master Theorem for Inequalities; Further Wrinkles)",
          ),
          S(
            "4.6: Recurrences and Selection I (Idea of Selection; Recursive Selection Algorithm)",
          ),
          S("4.6: Recurrences and Selection II (Analysis; Uneven Divisions)"),
          S(
            "5.1: Introduction to Probability (Examples; Complementary Probabilities; Uniform Distribution)",
          ),
          S(
            "5.2: Unions and Intersections (Principle of Inclusion-Exclusion for Probability and Counting)",
          ),
          S(
            "5.3: Conditional Probability and Independence (Bayes' Theorem; Independence; Tree Diagrams; Primality Testing)",
          ),
          S(
            "5.4: Random Variables (Binomial Probabilities; Expected Value; Indicator Random Variables)",
          ),
          S(
            "5.5: Probability Calculations in Hashing (Expected Items per Location; Empty Locations; Collisions; Max Elements)",
          ),
          S(
            "5.6: Conditional Expectations I (Running Times; Conditional Expected Values; Randomized Algorithms)",
          ),
          S(
            "5.6: Conditional Expectations II (Selection Revisited; QuickSort; RandomSelect Analysis)",
          ),
          S("5.7: Probability Distributions and Variance"),
          S("6.1: Graphs (Degree of a Vertex; Connectivity; Cycles; Trees)"),
          S(
            "6.2: Spanning Trees and Rooted Trees (Spanning Trees; BFS; Rooted Trees)",
          ),
          S(
            "6.3: Eulerian and Hamiltonian Graphs I (Eulerian Tours and Trails; Finding Eulerian Tours; Hamiltonian Paths and Cycles)",
          ),
          S(
            "6.3: Eulerian and Hamiltonian Graphs II (NP-Complete Problems; Proving That Problems Are NP-Complete)",
          ),
          S(
            "6.4: Matching Theory I (Idea of a Matching; Making Matchings Bigger)",
          ),
          S(
            "6.4: Matching Theory II (Bipartite Matching; Augmenting Paths; Augmentation-Cover Algorithm)",
          ),
          S(
            "6.5: Coloring and Planarity I (Idea of Coloring; Interval Graphs)",
          ),
          S(
            "6.5: Coloring and Planarity II (Planarity; Faces of a Planar Drawing; Five-Color Theorem)",
          ),
          S("Appendix A: Derivation of the More General Master Theorem"),
        ],
        code: [
          SW(
            "Ch. 1.1: Basic Programming Model (part 1: data types, statements, arrays)",
          ),
          SW(
            "Ch. 1.1: Basic Programming Model (part 2: static methods, APIs, input/output)",
          ),
          SW(
            "Ch. 1.2: Data Abstraction (part 1: abstract data types, interfaces)",
          ),
          SW("Ch. 1.2: Data Abstraction (part 2: implementing ADTs, examples)"),
          SW(
            "Ch. 1.3: Bags, Queues, and Stacks (part 1: APIs and implementations)",
          ),
          SW(
            "Ch. 1.3: Bags, Queues, and Stacks (part 2: applications and generics)",
          ),
          SW(
            "Ch. 1.4: Analysis of Algorithms (part 1: scientific method, order of growth)",
          ),
          SW(
            "Ch. 1.4: Analysis of Algorithms (part 2: common functions, amortized analysis)",
          ),
          SW("Ch. 1.5: Case Study: Union-Find (part 1: dynamic connectivity)"),
          SW(
            "Ch. 1.5: Case Study: Union-Find (part 2: implementations and analysis)",
          ),
          SW("Ch. 2.1: Elementary Sorts (selection, insertion, shell)"),
          SW("Ch. 2.2: Mergesort (top-down, bottom-up)"),
          SW("Ch. 2.3: Quicksort (partitioning, performance)"),
          SW("Ch. 2.4: Priority Queues (heap, heapsort)"),
          SW("Ch. 2.5: Applications (sorting algorithms comparison)"),
          SW("Ch. 3.1: Symbol Tables (API, ordered operations)"),
          SW("Ch. 3.2: Binary Search Trees (implementation, analysis)"),
          SW("Ch. 3.3: Balanced Search Trees (2-3 trees, red-black BSTs)"),
          SW("Ch. 3.4: Hash Tables (separate chaining, linear probing)"),
          SW("Ch. 3.5: Applications (sets, dictionaries, index clients)"),
          SW("Ch. 4.1: Undirected Graphs I (API, depth-first search)"),
          SW(
            "Ch. 4.1: Undirected Graphs II (breadth-first search, connected components)",
          ),
          SW(
            "Ch. 4.2: Directed Graphs I (reachability, cycles, topological sort)",
          ),
          SW("Ch. 4.2: Directed Graphs II (strong components, applications)"),
          SW("Ch. 4.3: Minimum Spanning Trees I (Prim, Kruskal)"),
          SW("Ch. 4.3: Minimum Spanning Trees II (applications, analysis)"),
          SW("Ch. 4.4: Shortest Paths I (Dijkstra, edge-weighted DAGs)"),
          SW("Ch. 4.4: Shortest Paths II (Bellman-Ford, applications)"),
          SW("Ch. 5.1: String Sorts (key-indexed counting, LSD, MSD)"),
          SW("Ch. 5.2: Tries (R-way tries, ternary search tries)"),
          SW("Ch. 5.3: Substring Search (KMP, Boyer-Moore, Rabin-Karp)"),
          SW("Ch. 5.4: Regular Expressions (REs, NFAs, applications)"),
          SW("Ch. 5.5: Data Compression (Huffman, LZW)"),
          SW("Ch. 6: Context I (event-driven simulation)"),
          SW("Ch. 6: Context II (B-tree, suffix arrays)"),
          SW("Ch. 6: Context III (network-flow, reduction)"),
          SW("Ch. 6: Context IV (intractability)"),
        ],
      },
      {
        title: "LeetCode",
        code: lc(
          "Arrays &amp; Hashing 1",
          "Two Pointers 1",
          "Sliding Window 1",
          "Stack 1",
          "Binary Search 1",
          "Linked List 1",
          "Trees 1",
          "Heap 1",
        ),
      },
    ],
  },
  {
    n: 3,
    icon: "⚙️",
    title: "Engineering Mathematics, Physics & Computer Systems",
    gate: "Croft complete, Young &amp; Freedman through electromagnetic waves (Ch. 15–32), and CS:APP labs complete — Data Lab, Bomb Lab, Attack Lab, Cache Lab, Shell Lab, Malloc Lab, Proxy Lab — plus the project work they require.",
    sections: [
      {
        title: null,
        math: [
          CR(
            "Ch. 14–15: Techniques of Integration; Applications of Integration",
          ),
          CR("Ch. 16–17: Further Topics in Integration; Numerical Integration"),
          CR("Ch. 18: Taylor Polynomials, Taylor Series and Maclaurin Series"),
          CR(
            "Ch. 19: Ordinary Differential Equations I (19.1–19.5): Basic Definitions; First-Order Equations; Integrating Factors; Second-Order Linear Equations",
          ),
          CR(
            "Ch. 19: Ordinary Differential Equations I (19.6–19.8): Constant Coefficient Equations; Series Solutions; Bessel Functions",
          ),
          CR("Ch. 20: Ordinary Differential Equations II"),
          CR(
            "Ch. 21: The Laplace Transform I (21.1–21.9): Definition and Properties; Derivatives and Integrals; Inverse Transforms; Convolution",
          ),
          CR(
            "Ch. 21: The Laplace Transform II (21.10–21.13): Solving Differential Equations; Transfer Functions; Poles, Zeros and the s Plane; Special Functions",
          ),
          CR("Ch. 22: Difference Equations and the z Transform"),
          CR("Ch. 23: Fourier Series"),
          CR(
            "Ch. 24: The Fourier Transform I (24.1–24.8): Definitions; Properties; Spectra; Duality; Convolution and Correlation",
          ),
          CR(
            "Ch. 24: The Fourier Transform II (24.9–24.15): The Discrete Fourier Transform; Discrete Cosine Transform; Discrete Convolution and Correlation",
          ),
          CR("Ch. 25: Functions of Several Variables"),
          CR("Ch. 26: Vector Calculus"),
          CR("Ch. 27: Line Integrals and Multiple Integrals"),
          CR("Ch. 28: Probability"),
          CR(
            "Ch. 29: Statistics and Probability Distributions I (29.1–29.9): Random Variables; Mean and Standard Deviation; Expected Value; Permutations and Combinations",
          ),
          CR(
            "Ch. 29: Statistics and Probability Distributions II (29.10–29.15): Binomial, Poisson, Uniform, Exponential and Normal Distributions; Reliability Engineering",
          ),
          ...YF_WAVES_THERMO_EM,
        ],
        code: [
          yt("xND0t1pr3KY", "C Programming Full Course for free ⚙️"),
          CA("Ch. 1: A Tour of Computer Systems"),
          CA("Ch. 2: Representing and Manipulating Information I (2.1)"),
          CA("Ch. 2: Representing and Manipulating Information II (2.2–2.3)"),
          CA("Ch. 2: Representing and Manipulating Information III (2.4–2.5)"),
          CA("Ch. 3: Machine-Level Representation of Programs I (3.1–3.4)"),
          CA("Ch. 3: Machine-Level Representation of Programs II (3.5–3.6)"),
          CA("Ch. 3: Machine-Level Representation of Programs III (3.7–3.9)"),
          CA("Ch. 3: Machine-Level Representation of Programs IV (3.10–3.12)"),
          CA("Ch. 4: Processor Architecture I (4.1–4.2)"),
          CA("Ch. 4: Processor Architecture II (4.3)"),
          CA("Ch. 4: Processor Architecture III (4.4–4.5)"),
          CA("Ch. 4: Processor Architecture IV (4.5.6–4.6)"),
          CA("Ch. 5: Optimizing Program Performance I (5.1–5.6)"),
          CA("Ch. 5: Optimizing Program Performance II (5.7–5.15)"),
          CA("Ch. 6: The Memory Hierarchy I (6.1–6.3)"),
          CA("Ch. 6: The Memory Hierarchy II (6.4–6.7)"),
          CA("Ch. 7: Linking"),
          CA("Ch. 8: Exceptional Control Flow I (8.1–8.3)"),
          CA("Ch. 8: Exceptional Control Flow II (8.4–8.8)"),
          CA("Ch. 9: Virtual Memory I (9.1–9.4)"),
          CA("Ch. 9: Virtual Memory II (9.5–9.8)"),
          CA("Ch. 9: Virtual Memory III (9.9–9.12)"),
          CA("Ch. 10: System-Level I/O"),
          CA("Ch. 11: Network Programming I (11.1–11.3)"),
          CA("Ch. 11: Network Programming II (11.4–11.7)"),
          CA("Ch. 12: Concurrent Programming I (12.1–12.4)"),
          CA("Ch. 12: Concurrent Programming II (12.5–12.8)"),
        ],
      },
      {
        title: "LeetCode",
        code: lc(
          "Arrays &amp; Strings 1",
          "Two Pointers 1",
          "Sliding Window 1",
          "Binary Search 1",
          "Stack 1",
          "Linked List 1",
          "Bit Manipulation 1",
          "Memory &amp; Pointers 1",
        ),
      },
    ],
  },
  {
    n: 4,
    icon: "🔬",
    title: "Mathematical Methods, Modern Physics, Compilers & Capstone",
    gate: "Riley, Hobson &amp; Bence and Young &amp; Freedman complete, Sandler complete (working C compiler passing the final test suite), both system design courses done, and the capstone documented and published.",
    sections: [
      {
        title:
          "Phase 1 — Riley, Hobson &amp; Bence and physics pair with Sandler",
        math: [
          ...YF_OPTICS,
          R(
            "Ch. 1: Preliminary Algebra (Polynomial Equations; Trigonometric Identities; Coordinate Geometry; Partial Fractions; Binomial Expansion; Methods of Proof)",
          ),
          R(
            "Ch. 2: Preliminary Calculus (Differentiation; Leibnitz' Theorem; Curvature; Integration; Reduction Formulae; Improper Integrals)",
          ),
          R("Ch. 3: Complex Numbers and Hyperbolic Functions"),
          R(
            "Ch. 4: Series and Limits I (4.1–4.4): Summation of Series; Convergence; Operations with Series",
          ),
          R(
            "Ch. 4: Series and Limits II (4.5–4.7): Power Series; Taylor Series; Evaluation of Limits",
          ),
          R(
            "Ch. 5: Partial Differentiation I (5.1–5.7): Total Differential; Exact Differentials; Chain Rule; Change of Variables; Taylor's Theorem",
          ),
          R(
            "Ch. 5: Partial Differentiation II (5.8–5.12): Stationary Values; Constraints; Envelopes; Differentiation of Integrals",
          ),
          R("Ch. 6: Multiple Integrals"),
          R("Ch. 7: Vector Algebra"),
          R(
            "Ch. 8: Matrices and Vector Spaces I (8.1–8.12): Vector Spaces; Linear Operators; Matrix Algebra; Determinants; Inverse; Rank; Special Matrices",
          ),
          R(
            "Ch. 8: Matrices and Vector Spaces II (8.13–8.18): Eigenvectors and Eigenvalues; Diagonalisation; Quadratic Forms; Simultaneous Equations; SVD",
          ),
          R("Ch. 9: Normal Modes"),
          R(
            "Ch. 10: Vector Calculus I (10.1–10.8): Differentiation and Integration of Vectors; Space Curves; Grad, Div and Curl",
          ),
          R(
            "Ch. 10: Vector Calculus II (10.9–10.10): Cylindrical and Spherical Polars; General Curvilinear Coordinates",
          ),
          R(
            "Ch. 11: Line, Surface and Volume Integrals I (11.1–11.6): Line Integrals; Green's Theorem; Conservative Fields; Surface and Volume Integrals",
          ),
          R(
            "Ch. 11: Line, Surface and Volume Integrals II (11.7–11.9): Integral Forms for Grad, Div and Curl; Divergence Theorem; Stokes' Theorem",
          ),
          R("Ch. 12: Fourier Series"),
          R("Ch. 13: Integral Transforms I (13.1): Fourier Transforms"),
          R("Ch. 13: Integral Transforms II (13.2–13.3): Laplace Transforms"),
          R("Ch. 14: First-Order Ordinary Differential Equations"),
          R(
            "Ch. 15: Higher-Order Ordinary Differential Equations I (15.1): Linear Equations with Constant Coefficients",
          ),
          R(
            "Ch. 15: Higher-Order Ordinary Differential Equations II (15.2–15.3): Variable Coefficients; General Equations",
          ),
          R("Ch. 16: Series Solutions of Ordinary Differential Equations"),
          R("Ch. 17: Eigenfunction Methods for Differential Equations"),
          R(
            "Ch. 18: Special Functions I (18.1–18.5): Legendre; Associated Legendre; Spherical Harmonics; Chebyshev; Bessel",
          ),
          R(
            "Ch. 18: Special Functions II (18.6–18.12): Spherical Bessel; Laguerre; Hermite; Hypergeometric; Gamma Function",
          ),
          ...YF_MODERN,
          R("Ch. 19: Quantum Operators"),
          R(
            "Ch. 20: Partial Differential Equations: General and Particular Solutions",
          ),
          R(
            "Ch. 21: Partial Differential Equations: Separation of Variables I (21.1–21.3)",
          ),
          R(
            "Ch. 21: Partial Differential Equations: Separation of Variables II (21.4–21.5): Integral Transform Methods; Green's Functions",
          ),
          R("Ch. 22: Calculus of Variations"),
          R("Ch. 23: Integral Equations"),
          R(
            "Ch. 24: Complex Variables I (24.1–24.7): Cauchy–Riemann; Elementary Functions; Singularities; Conformal Transformations",
          ),
          R(
            "Ch. 24: Complex Variables II (24.8–24.13): Complex Integrals; Cauchy's Theorem; Laurent Series; Residue Theorem; Contour Integration",
          ),
          R("Ch. 25: Applications of Complex Variables"),
          R(
            "Ch. 26: Tensors I (26.1–26.13): Cartesian Tensors; Tensor Algebra; Isotropic Tensors; Pseudotensors",
          ),
          R(
            "Ch. 26: Tensors II (26.14–26.22): General Coordinates; Metric Tensor; Christoffel Symbols; Covariant Differentiation; Geodesics",
          ),
          R(
            "Ch. 27: Numerical Methods I (27.1–27.4): Equations; Simultaneous Linear Equations; Numerical Integration",
          ),
          R(
            "Ch. 27: Numerical Methods II (27.5–27.8): Finite Differences; Differential Equations; Partial Differential Equations",
          ),
          R("Ch. 28: Group Theory"),
          R("Ch. 29: Representation Theory"),
          R(
            "Ch. 30: Probability I (30.1–30.6): Probability; Permutations and Combinations; Random Variables; Properties of Distributions",
          ),
          R(
            "Ch. 30: Probability II (30.7–30.15): Generating Functions; Important Distributions; Central Limit Theorem; Joint Distributions",
          ),
          R(
            "Ch. 31: Statistics I (31.1–31.5): Sample Statistics; Estimators; Maximum-Likelihood Method",
          ),
          R(
            "Ch. 31: Statistics II (31.6–31.7): Least Squares; Hypothesis Testing",
          ),
        ],
        code: [
          yt(
            "GQp1zzTwrIg",
            "C++ FULL COURSE For Beginners (Learn C++ in 10 hours)",
          ),
          ...SANDLER,
        ],
      },
      {
        title: "Phase 2 — System design",
        code: [
          yt(
            "soTfFFIQQ8U",
            "Design Software Systems Like a Senior Engineer – Complete Course",
          ),
          yt(
            "C842vFY5kRo",
            "System Design Course – APIs, Databases, Caching, CDNs, Load Balancing &amp; Production Infra",
          ),
        ],
      },
      {
        title: "Phase 3 — Capstone",
        code: [
          "Capstone — Implement a graph library with Sedgewick Ch. 4 algorithms",
          "Capstone — Build a compiler front end using Sandler's techniques",
          "Capstone — Add optimization passes to the C compiler",
          "Capstone — Document and publish the capstone project",
        ],
      },
      {
        title: "LeetCode",
        code: lc(
          "Graphs &amp; Search 1",
          "Dynamic Programming 1",
          "Greedy &amp; Intervals 1",
          "Backtracking 1",
          "Math &amp; Geometry 1",
          "Bit Manipulation 1",
          "Simulation &amp; Monte Carlo 1",
          "Complexity &amp; NP-Style 1",
        ),
      },
    ],
  },
];

/* ---------- weave maths and code evenly, then assign IDs ---------- */
function weave(m, c) {
  const n = m.length + c.length;
  const upTo = (k) => Math.floor((k * m.length + n - 1) / n);
  const out = [];
  let mi = 0,
    ci = 0;
  for (let k = 0; k < n; k++) {
    if (upTo(k + 1) > upTo(k)) out.push(["math", m[mi++]]);
    else out.push(["code", c[ci++]]);
  }
  return out;
}
DATA.forEach((b) => {
  let i = 0;
  b.sections.forEach((sec) => {
    sec.sessions = weave(sec.math || [], sec.code || []).map(
      ([strand, text]) => [
        `${b.n}.${String(++i).padStart(2, "0")}`,
        strand,
        text,
      ],
    );
  });
});

/* ---------- state ---------- */
const STORAGE_KEY = "curriculum-v7";
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const TOTAL = DATA.reduce(
  (t, b) => t + b.sections.reduce((s, sec) => s + sec.sessions.length, 0),
  0,
);

function safeRead() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? parsed
      : {};
  } catch (e) {
    return {};
  }
}
function safeWrite(value) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch (e) {
    /* storage blocked: page still works without persistence */
  }
}

let state = safeRead();
let lastDone = null;
let filter = "all";

const allIds = new Set();
const strandOf = {};
DATA.forEach((b) =>
  b.sections.forEach((sec) =>
    sec.sessions.forEach(([id, strand]) => {
      allIds.add(id);
      strandOf[id] = strand;
    }),
  ),
);

const getDoneCount = () => Array.from(allIds).filter((id) => state[id]).length;

function getNextId() {
  for (const b of DATA)
    for (const sec of b.sections)
      for (const [id, strand] of sec.sessions)
        if (!state[id] && (filter === "all" || strand === filter)) return id;
  return null;
}

/* ---------- render ---------- */
function render() {
  const main = document.getElementById("main");
  let html = "";
  let day = 0;
  DATA.forEach((block) => {
    html += `<section class="block" aria-labelledby="block-${block.n}">`;
    html += `<div class="block-header"><span class="block-kicker">BLOCK ${block.n}</span>`;
    html += `<h2 class="block-title" id="block-${block.n}">${block.icon} ${esc(block.title)}</h2></div>`;
    block.sections.forEach((sec) => {
      if (sec.title) html += `<h3 class="phase-title">${esc(sec.title)}</h3>`;
      html += `<div class="session-list">`;
      sec.sessions.forEach(([id, strand, text]) => {
        day++;
        html += `<label class="row" data-id="${id}" data-strand="${strand}">`;
        html += `<input class="tick" type="checkbox" data-id="${id}" aria-label="Mark ${id} complete">`;
        html += `<span class="box" aria-hidden="true"></span>`;
        html += `<span class="sid">${id}</span>`;
        html += `<span class="strand ${strand}" aria-hidden="true">${strand === "code" ? "💻" : "📐"}</span>`;
        html += `<span class="session-text"><span class="daytag ${strand}">Day ${day} · ${strand === "code" ? "Programming" : "Maths"}</span>${text}</span></label>`;
      });
      html += `</div>`;
    });
    html += `<div class="gate"><strong>🏆 Gate</strong><p>${block.gate}</p></div></section>`;
  });
  main.innerHTML = html;
  main
    .querySelectorAll(".row a")
    .forEach((el) => el.addEventListener("click", (e) => e.stopPropagation()));
  updateUI(false);
}

function updateUI(pop) {
  const done = getDoneCount();
  const remaining = TOTAL - done;
  const countLine = document.getElementById("count-line");
  const pct = TOTAL === 0 ? 0 : (done / TOTAL) * 100;

  countLine.textContent =
    done === TOTAL
      ? "0 — finish line 🏁"
      : `${remaining} ${remaining === 1 ? "session" : "sessions"} to go`;
  document.getElementById("done-meta").textContent =
    `${done} / ${TOTAL} complete`;
  document.getElementById("percent-meta").textContent = `${Math.round(pct)}%`;
  document.getElementById("progress-bar").style.width = `${pct}%`;
  document
    .getElementById("progress-track")
    .setAttribute("aria-valuenow", String(Math.round(pct)));

  const nextId = getNextId();
  document.querySelectorAll(".row").forEach((row) => {
    const id = row.dataset.id;
    const isDone = Boolean(state[id]);
    row.classList.toggle("done", isDone);
    row.classList.toggle("next", id === nextId);
    row.hidden = filter !== "all" && row.dataset.strand !== filter;
    row.querySelector("input.tick").checked = isDone;
  });

  document.querySelectorAll(".session-list").forEach((list) => {
    const any = list.querySelector(".row:not([hidden])");
    list.hidden = !any;
    const prev = list.previousElementSibling;
    if (prev && prev.classList.contains("phase-title")) prev.hidden = !any;
  });

  ["math", "code"].forEach((s) => {
    const ids = [...allIds].filter((id) => strandOf[id] === s);
    document.getElementById("f-" + s).textContent =
      `${ids.filter((id) => state[id]).length}/${ids.length}`;
  });
  document
    .querySelectorAll(".filter")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.filter === filter)),
    );

  if (pop && lastDone !== null && done !== lastDone) {
    countLine.classList.remove("pop");
    void countLine.offsetWidth;
    countLine.classList.add("pop");
  }
  lastDone = done;
}

/* ---------- events ---------- */
document.getElementById("main").addEventListener("change", (event) => {
  const cb = event.target.closest("input.tick");
  if (!cb) return;
  if (cb.checked) state[cb.dataset.id] = true;
  else delete state[cb.dataset.id];
  safeWrite(state);
  updateUI(true);
});

document.getElementById("clear-all").addEventListener("click", () => {
  if (!window.confirm("Clear all ticks? This cannot be undone.")) return;
  state = {};
  safeWrite(state);
  updateUI(true);
});

document.querySelector(".filters").addEventListener("click", (e) => {
  const b = e.target.closest(".filter");
  if (!b) return;
  filter = b.dataset.filter;
  updateUI(false);
});

render();
