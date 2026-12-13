// Verbal + skim-topics MCQ bank (50) for the Vodafone Idea online assessment. Source: "Verbal and Skim Topics
// for the OA" notes (Units 1 to 8). Python outputs were run on Python 3.13; C snippets use defined behaviour only.
// In every q(...) call the CORRECT option is listed first; the app shuffles the options on screen.
window.QUIZ_SKIM = (() => {
  const sections = [
    { id: "k1", part: "A", title: "Verbal ability", src: "Notes Unit 1" },
    { id: "k2", part: "B", title: "Numbers, Boolean, combinational", src: "Notes Unit 2" },
    { id: "k3", part: "B", title: "Flip-flops, counters, timing", src: "Notes Unit 3" },
    { id: "k4", part: "B", title: "C and Python output", src: "Notes Unit 4" },
    { id: "k5", part: "B", title: "Data structures, OS, cloud", src: "Notes Unit 5" },
    { id: "k6", part: "C", title: "Signals, DSP, analog", src: "Notes Unit 6" },
    { id: "k7", part: "C", title: "Antennas, lines, processors", src: "Notes Unit 7" },
    { id: "k8", part: "C", title: "Vi and Indian telecom", src: "Notes Unit 8" },
  ];
  const questions = [];
  const q = (s, ref, stem, o, why) =>
    questions.push({ n: questions.length + 1, s, q: stem, o, a: 0, why, ref });

  /* ===================== K1 · Unit 1 ===================== */
  q("k1", "Unit 1 · Agreement",
    "Choose the correct sentence.",
    ["Each of the engineers has submitted a report.", "Each of the engineers have submitted a report.",
     "Each of the engineers have submitted their reports.", "Each of the engineers are submitting a report."],
    "Each, every, either and neither take a singular verb.");
  q("k1", "Unit 1 · Agreement",
    "Neither the manager nor the engineers ______ present at the review.",
    ["were", "was", "is", "has been"],
    "With neither/nor the verb agrees with the nearer subject, here the plural engineers.");
  q("k1", "Unit 1 · Tense",
    "Find the error: \"If it will rain tomorrow, the drive test will be postponed.\"",
    ["\"will rain\" should be \"rains\"", "\"will be\" should be \"is\"", "\"postponed\" should be \"postpone\"", "No error"],
    "No future tense in an if/when/unless clause: \"If it rains tomorrow\".");
  q("k1", "Unit 1 · Usage",
    "Choose the correct sentence.",
    ["No sooner had he logged in than the server crashed.", "No sooner had he logged in when the server crashed.",
     "No sooner he had logged in than the server crashed.", "No sooner had he logged in then the server crashed."],
    "The pairs are no sooner ... than and hardly/scarcely ... when, with inversion (had he).");
  q("k1", "Unit 1 · Usage",
    "Which phrase is correct?",
    ["He is senior to me.", "He is senior than me.", "He is more senior than me in rank to.", "He is seniorer than me."],
    "Senior, junior, superior, inferior and prefer take \"to\".");
  q("k1", "Unit 1 · Nouns",
    "Choose the correct sentence.",
    ["She gave me some useful advice.", "She gave me many useful advices.", "She gave me an useful advice.", "She gave me a useful advices."],
    "Advice is uncountable: some advice, a piece of advice.");
  q("k1", "Unit 1 · Vocabulary",
    "Choose the word most nearly OPPOSITE to <em>impede</em>.",
    ["facilitate", "obstruct", "delay", "hamper"],
    "Impede means hinder; its opposite is facilitate. The other three are synonyms.");
  q("k1", "Unit 1 · Para-jumble",
    "Which sentence is most likely to OPEN a paragraph?",
    ["Telecom operators in India are racing to expand 5G coverage.", "However, this requires heavy investment in spectrum.",
     "These towers are then connected by fibre backhaul.", "It also lowers the cost per gigabyte."],
    "An opener introduces its subject with a full noun, not a connector (however) or a pronoun (these, it).");

  /* ===================== K2 · Unit 2 ===================== */
  q("k2", "Unit 2 · Two's complement",
    "The range of an 8-bit two's complement number is",
    ["−128 to +127", "−127 to +127", "−128 to +128", "0 to 255"],
    "−2^(n−1) to 2^(n−1) − 1. One's complement gives −127 to +127 with two zeros.");
  q("k2", "Unit 2 · Two's complement",
    "−18 in 8-bit two's complement is",
    ["1110 1110", "1110 1101", "1001 0010", "0001 0010"],
    "18 = 0001 0010; invert to 1110 1101; add 1 to get 1110 1110 (EE hex).");
  q("k2", "Unit 2 · Gates",
    "The minimum number of 2-input NAND gates needed to build an XOR gate is",
    ["4", "3", "5", "2"],
    "XOR needs 4 NANDs (5 NORs). OR needs 3 NANDs, AND needs 2.");
  q("k2", "Unit 2 · K-map",
    "A 4-variable function is 1 at minterms 0, 2, 8, 10 only. It simplifies to",
    ["B′D′", "A′C′", "BD", "A′B′"],
    "Those are the four corners of the K-map, which are adjacent: B = 0 and D = 0.");
  q("k2", "Unit 2 · MUX",
    "How many select lines does a 32:1 multiplexer need?",
    ["5", "32", "4", "16"],
    "2^n inputs need n select lines: 2^5 = 32.");
  q("k2", "Unit 2 · Boolean",
    "A + A′B simplifies to",
    ["A + B", "A", "AB", "A′ + B"],
    "Absorption: A + A′B = (A + A′)(A + B) = A + B.");

  /* ===================== K3 · Unit 3 ===================== */
  q("k3", "Unit 3 · Flip-flops",
    "For a JK flip-flop with J = K = 1, at each active clock edge the output",
    ["toggles", "is set to 1", "is reset to 0", "holds its value"],
    "Q⁺ = JQ′ + K′Q = Q′ when J = K = 1. SR with S = R = 1 is forbidden instead.");
  q("k3", "Unit 3 · Counters",
    "A Johnson counter built with 5 flip-flops has how many distinct states?",
    ["10", "5", "32", "31"],
    "A Johnson (twisted-ring) counter has 2n states; a ring counter has n.");
  q("k3", "Unit 3 · Counters",
    "A 1 MHz clock drives a mod-5 counter followed by a T flip-flop. The T flip-flop's output frequency is",
    ["100 kHz", "200 kHz", "500 kHz", "40 kHz"],
    "1 MHz / 5 = 200 kHz; a T flip-flop divides by 2: 100 kHz.");
  q("k3", "Unit 3 · Timing",
    "t<sub>cq</sub> = 2 ns, worst logic delay 6 ns, t<sub>setup</sub> = 2 ns, no skew. The maximum clock frequency is",
    ["100 MHz", "125 MHz", "166 MHz", "83 MHz"],
    "T_min = 2 + 6 + 2 = 10 ns, so f_max = 100 MHz.");
  q("k3", "Unit 3 · Timing",
    "A design fails its hold-time check. Which change fixes it?",
    ["Adding delay (buffers) on the short data path", "Lowering the clock frequency",
     "Raising the clock frequency", "Using a faster flip-flop with a shorter t_cq"],
    "Hold does not depend on the clock period. The short path must be slowed; a smaller t_cq makes hold worse.");
  q("k3", "Unit 3 · FSM",
    "In which machine can the output change in the middle of a clock cycle when an input changes?",
    ["Mealy", "Moore", "Both", "Neither"],
    "A Mealy output depends on state and input; a Moore output depends only on state.");

  /* ===================== K4 · Unit 4 ===================== */
  q("k4", "Unit 4 · C",
    "<code>int a = 7, b = 2; printf(\"%d %d\", a / b, a % b);</code> prints",
    ["3 1", "3.5 1", "3 0", "4 1"],
    "int / int is integer division.");
  q("k4", "Unit 4 · C",
    "<code>printf(\"%d %d\", -7 / 2, -7 % 2);</code> prints (C99 or later)",
    ["-3 -1", "-4 1", "-3 1", "-4 -1"],
    "C truncates toward zero and the remainder takes the dividend's sign. Python's -7//2, -7%2 give -4, 1.");
  q("k4", "Unit 4 · C",
    "<code>char s[] = \"hello\"; printf(\"%zu %zu\", sizeof(s), strlen(s));</code> prints",
    ["6 5", "5 5", "5 6", "8 5"],
    "sizeof counts the terminating '\\0'; strlen does not.");
  q("k4", "Unit 4 · C",
    "<code>switch (2) { case 1: printf(\"A\"); case 2: printf(\"B\"); case 3: printf(\"C\"); break; default: printf(\"D\"); }</code> prints",
    ["BC", "B", "BCD", "ABC"],
    "Without a break, execution falls through from case 2 into case 3, then breaks.");
  q("k4", "Unit 4 · C",
    "<code>#define SQ(x) x*x</code> then <code>printf(\"%d\", SQ(2+3));</code> prints",
    ["11", "25", "13", "10"],
    "Text substitution: 2+3*2+3 = 11. Write ((x)*(x)).");
  q("k4", "Unit 4 · Python",
    "What does this print?<br><code>def f(x, l=[]):<br>&nbsp;&nbsp;l.append(x); return l<br>f(1); print(f(2))</code>",
    ["[1, 2]", "[2]", "[1]", "an error"],
    "The default list is created once and shared between calls. (Run on Python 3.13.)");
  q("k4", "Unit 4 · Python",
    "<code>print(7 // 2, -7 // 2, -7 % 3)</code> prints",
    ["3 -4 2", "3 -3 -1", "3 -4 -1", "3.5 -3.5 2"],
    "// floors toward minus infinity; % takes the sign of the divisor. (Run on Python 3.13.)");
  q("k4", "Unit 4 · Python",
    "<code>g = [[0]*3]*2; g[0][0] = 1; print(g)</code> prints",
    ["[[1, 0, 0], [1, 0, 0]]", "[[1, 0, 0], [0, 0, 0]]", "[[1, 1, 1], [0, 0, 0]]", "an error"],
    "*2 copies the reference: both rows are the same list object. (Run on Python 3.13.)");

  /* ===================== K5 · Unit 5 ===================== */
  q("k5", "Unit 5 · Data structures",
    "Which data structure is used to check balanced brackets and to implement function calls?",
    ["Stack", "Queue", "Heap", "Hash table"],
    "LIFO order matches the most recent open bracket or call.");
  q("k5", "Unit 5 · Sorting",
    "The worst-case time complexity of quicksort is",
    ["O(n²)", "O(n log n)", "O(n)", "O(log n)"],
    "With a bad pivot (for example on sorted input) the partitions are unbalanced. Merge sort is always O(n log n).");
  q("k5", "Unit 5 · Searching",
    "Binary search on a sorted array of 1024 elements needs at most about",
    ["11 comparisons", "1024 comparisons", "512 comparisons", "32 comparisons"],
    "log₂1024 = 10, so about 10 to 11 comparisons.");
  q("k5", "Unit 5 · OS",
    "Which is NOT one of the four necessary conditions for deadlock?",
    ["Preemption", "Mutual exclusion", "Hold and wait", "Circular wait"],
    "The Coffman conditions are mutual exclusion, hold and wait, NO preemption, and circular wait.");
  q("k5", "Unit 5 · Cloud",
    "What is the main difference between a container and a virtual machine?",
    ["A container shares the host OS kernel; a VM runs its own guest OS", "A VM shares the host kernel; a container runs its own OS",
     "Containers need a type-1 hypervisor", "There is no difference in overhead"],
    "That is why containers are lighter and start in seconds.");
  q("k5", "Unit 5 · SDN / NFV",
    "Software-defined networking (SDN) mainly",
    ["separates the control plane from the data plane", "runs network functions as software on commodity servers",
     "replaces fibre with wireless backhaul", "encrypts traffic between routers"],
    "The option about running network functions on commodity servers describes NFV. A central controller programs the switches (OpenFlow).");

  /* ===================== K6 · Unit 6 ===================== */
  q("k6", "Unit 6 · Systems",
    "The system y(t) = 2x(t) + 3 is",
    ["nonlinear", "linear and time-invariant", "linear but time-varying", "non-causal"],
    "The constant 3 breaks superposition (zero input does not give zero output). It is time-invariant and causal.");
  q("k6", "Unit 6 · Convolution",
    "Linear convolution of a 5-sample sequence with a 3-sample sequence gives how many samples?",
    ["7", "8", "15", "5"],
    "N₁ + N₂ − 1 = 5 + 3 − 1 = 7.");
  q("k6", "Unit 6 · Filters",
    "Which statement about FIR filters is true?",
    ["They are always stable and can have exactly linear phase", "They need fewer coefficients than IIR for the same sharpness",
     "They have poles outside the origin", "They are designed with the bilinear transform"],
    "FIR has no feedback (poles only at the origin). IIR is the one with lower order, poles and the bilinear transform.");
  q("k6", "Unit 6 · Filters",
    "Which analog filter is maximally flat in the passband with no ripple?",
    ["Butterworth", "Chebyshev type I", "Elliptic", "Chebyshev type II with ripple in the passband"],
    "Butterworth is maximally flat. Chebyshev I ripples in the passband; elliptic ripples in both bands.");
  q("k6", "Unit 6 · Op-amp",
    "An inverting amplifier has R<sub>f</sub> = 100 kΩ and R<sub>in</sub> = 10 kΩ. Its voltage gain is",
    ["−10", "+11", "+10", "−11"],
    "Inverting: −R_f/R_in = −10. A non-inverting stage with the same resistors gives +11.");
  q("k6", "Unit 6 · Power amplifiers",
    "The maximum efficiency of a class B push-pull amplifier is",
    ["78.5%", "25%", "50%", "above 90%"],
    "π/4 = 78.5%. Class A is 25% (50% transformer-coupled); class C exceeds 90%.");

  /* ===================== K7 · Unit 7 ===================== */
  q("k7", "Unit 7 · Lines",
    "A 100 Ω load is connected to a 50 Ω line. The VSWR is",
    ["2", "1.5", "3", "0.33"],
    "Γ = (100 − 50)/(100 + 50) = 1/3; VSWR = (1 + 1/3)/(1 − 1/3) = 2.");
  q("k7", "Unit 7 · Lines",
    "The reflection coefficient at a short-circuited line end is",
    ["−1", "+1", "0", "∞"],
    "Γ = (0 − Z₀)/(0 + Z₀) = −1. An open circuit gives +1, a matched load 0.");
  q("k7", "Unit 7 · Antennas",
    "The radiation resistance of a half-wave dipole is about",
    ["73 Ω", "36.5 Ω", "50 Ω", "300 Ω"],
    "73 Ω for the λ/2 dipole; a λ/4 monopole over ground has 36.5 Ω. It has 2.15 dBi gain.");
  q("k7", "Unit 7 · Fibre",
    "Silica optical fibre has its lowest attenuation near",
    ["1550 nm", "850 nm", "1310 nm", "650 nm"],
    "About 0.2 dB/km at 1550 nm, where EDFAs amplify. 1310 nm is the zero-dispersion window.");
  q("k7", "Unit 7 · Processors",
    "The 8086 can address how much memory?",
    ["1 MB", "64 KB", "16 MB", "4 GB"],
    "20 address lines: 2^20 = 1 MB (segment × 16 + offset). The 8085 has 16 lines: 64 KB.");

  /* ===================== K8 · Unit 8 ===================== */
  q("k8", "Unit 8 · Vi",
    "Vodafone Idea was formed by the merger of Vodafone India and Idea Cellular, completed in",
    ["August 2018", "September 2016", "October 2022", "September 2020"],
    "31 August 2018. Sept 2016 is Jio's launch, Sept 2020 the Vi rebrand, Oct 2022 India's 5G launch.");
  q("k8", "Unit 8 · Vi",
    "Who is Vodafone Idea's largest shareholder (as of 2026)?",
    ["The Government of India, at about 49%", "Vodafone Group, at about 75%", "Aditya Birla Group, at about 60%", "Reliance Industries"],
    "Converted spectrum and interest dues raised the government's stake to 48.99% in March 2025.");
  q("k8", "Unit 8 · Regulators",
    "Which body regulates tariffs and quality of service for telecom in India?",
    ["TRAI", "DoT", "TDSAT", "C-DOT"],
    "TRAI (1997) regulates. DoT licenses and auctions spectrum; TDSAT hears appeals; C-DOT does R&amp;D.");
  q("k8", "Unit 8 · Law",
    "The Telecommunications Act, 2023 replaced which law?",
    ["The Indian Telegraph Act, 1885", "The Information Technology Act, 2000", "The TRAI Act, 1997", "The Companies Act, 2013"],
    "It replaced the Indian Telegraph Act 1885 and the Wireless Telegraphy Act 1933.");
  q("k8", "Unit 8 · 5G",
    "Which band is the main 5G capacity band used by Indian operators?",
    ["n78 (3.3 to 3.67 GHz)", "n28 (700 MHz)", "Band 3 (1800 MHz)", "n258 (26 GHz)"],
    "n78 mid-band carries most 5G traffic; n28 is for coverage, n258 is mmWave hotspots, band 3 is 4G.");

  // counts
  sections.forEach((s) => { s.count = questions.filter((x) => x.s === s.id).length; });
  return { sections, questions };
})();
