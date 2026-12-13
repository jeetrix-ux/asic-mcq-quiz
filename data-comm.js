// Communication + SQL + Linux MCQ bank (50) for the Vodafone Idea online assessment. Source: "Comm and SQL
// for the OA" notes (Units 1 to 9). Every SQL output was run on SQLite with the notes' sample tables.
// In every q(...) call the CORRECT option is listed first; the app shuffles the options on screen.
window.QUIZ_COMM = (() => {
  const sections = [
    { id: "c1", part: "A", title: "Decibels, noise figure, capacity", src: "Notes Unit 1" },
    { id: "c2", part: "A", title: "AM, FM and the superheterodyne", src: "Notes Unit 2" },
    { id: "c3", part: "A", title: "Sampling, PCM, DM, line codes", src: "Notes Unit 3" },
    { id: "c4", part: "A", title: "Digital modulation and BER", src: "Notes Unit 4" },
    { id: "c5", part: "A", title: "Entropy and error-control coding", src: "Notes Unit 5" },
    { id: "c6", part: "B", title: "SQL clauses, NULL, aggregates", src: "Notes Unit 6" },
    { id: "c7", part: "B", title: "Joins, subqueries, ranking", src: "Notes Unit 7" },
    { id: "c8", part: "B", title: "Keys, normal forms, ACID", src: "Notes Unit 8" },
    { id: "c9", part: "B", title: "Linux and network commands", src: "Notes Unit 9" },
  ];
  const questions = [];
  const q = (s, ref, stem, o, why) =>
    questions.push({ n: questions.length + 1, s, q: stem, o, a: 0, why, ref });
  const EMP = "Sample <code>employees</code>: salaries 70000, 50000, 60000, 60000, 45000, 52000; Neha's dept_id is NULL; departments 10, 20, 30, 40 (HR, 40, has no staff). ";

  /* ===================== C1 · Unit 1 ===================== */
  q("c1", "Unit 1 · Decibels",
    "A voltage is doubled across the same load. The change in level is",
    ["6 dB", "3 dB", "2 dB", "10 dB"],
    "Power ∝ V², so 20 log 2 ≈ 6 dB. Doubling power is 3 dB.");
  q("c1", "Unit 1 · Decibels",
    "Two uncorrelated signals of 10 dBm each are combined. The total power is",
    ["13 dBm", "20 dBm", "10 dBm", "100 dBm"],
    "10 mW + 10 mW = 20 mW = 13 dBm. Powers add linearly, not in dB.");
  q("c1", "Unit 1 · Noise figure",
    "An LNA (NF 3 dB, gain 20 dB) is followed by a mixer with NF 10 dB. The overall noise figure is about",
    ["3.2 dB", "13 dB", "10 dB", "6.5 dB"],
    "F = 2 + (10 − 1)/100 = 2.09 → 3.2 dB. The first stage dominates.");
  q("c1", "Unit 1 · Noise temperature",
    "An amplifier has a noise figure of 3 dB. Its equivalent noise temperature is about",
    ["290 K", "580 K", "870 K", "145 K"],
    "T_e = (F − 1) × 290 = (2 − 1) × 290 = 290 K.");
  q("c1", "Unit 1 · Shannon",
    "A channel has B = 3.1 kHz and SNR = 30 dB. Its Shannon capacity is about",
    ["31 kbps", "93 kbps", "3.1 kbps", "186 kbps"],
    "C = 3100 × log₂(1001) ≈ 3100 × 9.97 ≈ 30.9 kbps. Use the SNR as a ratio (1000), not 30.");
  q("c1", "Unit 1 · Nyquist",
    "A noiseless channel of 3 kHz bandwidth carries 4-level signals. The maximum bit rate is",
    ["12 kbps", "6 kbps", "24 kbps", "3 kbps"],
    "C = 2B log₂M = 2 × 3000 × 2 = 12 kbps.");

  /* ===================== C2 · Unit 2 ===================== */
  q("c2", "Unit 2 · AM power",
    "An AM transmitter has a carrier power of 100 W and modulation index 0.5. The total transmitted power is",
    ["112.5 W", "125 W", "150 W", "105 W"],
    "P_t = P_c(1 + μ²/2) = 100 × 1.125 = 112.5 W.");
  q("c2", "Unit 2 · AM efficiency",
    "The maximum power efficiency of standard AM (DSB-FC) with single-tone modulation is",
    ["33.3%", "50%", "66.7%", "100%"],
    "η = μ²/(2 + μ²), which is 1/3 at μ = 1. Beyond μ = 1 the signal is overmodulated.");
  q("c2", "Unit 2 · AM index",
    "An AM envelope has A<sub>max</sub> = 15 V and A<sub>min</sub> = 5 V. The modulation index is",
    ["0.5", "0.33", "0.67", "2"],
    "μ = (15 − 5)/(15 + 5) = 10/20 = 0.5.");
  q("c2", "Unit 2 · Carson",
    "Commercial FM uses Δf = 75 kHz with f<sub>m</sub> = 15 kHz. By Carson's rule the bandwidth is",
    ["180 kHz", "150 kHz", "90 kHz", "200 kHz"],
    "B = 2(Δf + f_m) = 2(75 + 15) = 180 kHz (channels are spaced 200 kHz).");
  q("c2", "Unit 2 · FM vs PM",
    "The modulating frequency of a tone is doubled while its amplitude stays the same. What happens to the modulation index?",
    ["FM: β halves; PM: β is unchanged", "FM: β doubles; PM: β halves",
     "FM: β is unchanged; PM: β halves", "Both halve"],
    "FM: β = k_f A_m / f_m. PM: β = k_p A_m, independent of f_m.");
  q("c2", "Unit 2 · FM spectrum",
    "In single-tone FM, the carrier component disappears completely when β is about",
    ["2.405", "1", "0.5", "3.14"],
    "The carrier amplitude is A_c J₀(β), whose first zero is at β = 2.405.");
  q("c2", "Unit 2 · Superheterodyne",
    "An AM receiver with a 455 kHz IF is tuned to 1000 kHz, with the LO above the signal. The image frequency is",
    ["1910 kHz", "1455 kHz", "545 kHz", "2455 kHz"],
    "f_LO = 1455 kHz; image = f_s + 2 f_IF = 1000 + 910 = 1910 kHz.");

  /* ===================== C3 · Unit 3 ===================== */
  q("c3", "Unit 3 · Nyquist rate",
    "The Nyquist rate of x(t) = cos(200πt) + 3 cos(600πt) is",
    ["600 Hz", "300 Hz", "200 Hz", "1200 Hz"],
    "The components are at 100 Hz and 300 Hz; Nyquist rate = 2 × 300 = 600 Hz.");
  q("c3", "Unit 3 · Aliasing",
    "A 7 kHz tone is sampled at 10 kHz and reconstructed with an ideal 5 kHz low-pass filter. The output tone is at",
    ["3 kHz", "7 kHz", "17 kHz", "10 kHz"],
    "Under-sampled: the tone aliases to |7 − 10| = 3 kHz.");
  q("c3", "Unit 3 · PCM",
    "Telephone speech is sampled at 8 kHz with 8-bit PCM. The bit rate is",
    ["64 kbps", "16 kbps", "56 kbps", "128 kbps"],
    "R_b = n f_s = 8 × 8000 = 64 kbps (one DS0 channel).");
  q("c3", "Unit 3 · SQNR",
    "For a full-scale sinusoid, the SQNR of 8-bit uniform PCM is about",
    ["49.9 dB", "48 dB", "56 dB", "8 dB"],
    "6.02n + 1.76 = 48.16 + 1.76 = 49.9 dB. Each extra bit adds about 6 dB.");
  q("c3", "Unit 3 · E1",
    "The E1 carrier used in India and Europe has a rate of",
    ["2.048 Mbps", "1.544 Mbps", "64 kbps", "8.448 Mbps"],
    "32 time slots × 8 bits × 8000 frames/s = 2.048 Mbps. T1 (24 channels) is 1.544 Mbps.");
  q("c3", "Unit 3 · Delta modulation",
    "In delta modulation, slope overload is avoided by making",
    ["the step size times the sampling rate at least the maximum slope of the signal", "the step size as small as possible",
     "the sampling rate equal to the Nyquist rate", "the number of bits per sample larger"],
    "Δ·f_s ≥ max|dm/dt| (2πf_m A_m for a tone). A large Δ, however, raises granular noise.");
  q("c3", "Unit 3 · Line codes",
    "Which line code has a transition in the middle of every bit, no DC component, and is used in 10 Mbps Ethernet?",
    ["Manchester", "NRZ-L", "AMI", "Unipolar RZ"],
    "Manchester is self-clocking with no DC, at the cost of twice the NRZ bandwidth.");

  /* ===================== C4 · Unit 4 ===================== */
  q("c4", "Unit 4 · Bandwidth",
    "For a 10 kbps bit stream, the null-to-null bandwidths of BPSK and QPSK are",
    ["20 kHz and 10 kHz", "10 kHz and 5 kHz", "20 kHz and 20 kHz", "10 kHz and 20 kHz"],
    "BPSK: 2R_b. QPSK sends 2 bits per symbol, halving the symbol rate: R_b.");
  q("c4", "Unit 4 · BER",
    "At the same E<sub>b</sub>/N<sub>0</sub>, the bit error rate of QPSK compared with BPSK is",
    ["the same", "twice as high", "3 dB worse", "half"],
    "Gray-coded QPSK is two independent BPSK streams in quadrature: same BER per bit, half the bandwidth.");
  q("c4", "Unit 4 · BER",
    "Which binary scheme needs the least E<sub>b</sub>/N<sub>0</sub> for a given BER?",
    ["Coherent BPSK", "Coherent BFSK", "Noncoherent FSK", "OOK with envelope detection"],
    "BPSK uses antipodal signals: Q(√(2E_b/N₀)). Coherent BFSK is 3 dB worse; noncoherent schemes are worse still.");
  q("c4", "Unit 4 · Raised cosine",
    "QPSK at 10 kbps uses raised-cosine pulses with roll-off 0.25. The passband bandwidth is",
    ["6.25 kHz", "12.5 kHz", "5 kHz", "10 kHz"],
    "R_s = 5 kBd; B = R_s(1 + α) = 5 × 1.25 = 6.25 kHz.");
  q("c4", "Unit 4 · Matched filter",
    "The maximum output SNR of a matched filter for a pulse of energy E in white noise of PSD N<sub>0</sub>/2 is",
    ["2E/N₀", "E/N₀", "E/2N₀", "it depends on the pulse shape"],
    "Peak SNR = 2E/N₀ for any pulse shape; only the energy matters.");
  q("c4", "Unit 4 · MSK",
    "MSK is continuous-phase FSK with a tone spacing of",
    ["R<sub>b</sub>/2", "R<sub>b</sub>", "2R<sub>b</sub>", "R<sub>b</sub>/4"],
    "The minimum spacing for coherent orthogonality is R_b/2 (h = 0.5). GSM uses GMSK, a Gaussian-filtered MSK.");

  /* ===================== C5 · Unit 5 ===================== */
  q("c5", "Unit 5 · Entropy",
    "A source emits four symbols with probabilities 1/2, 1/4, 1/8 and 1/8. Its entropy is",
    ["1.75 bits/symbol", "2 bits/symbol", "1.5 bits/symbol", "1 bit/symbol"],
    "0.5(1) + 0.25(2) + 0.125(3) + 0.125(3) = 1.75. A Huffman code (0, 10, 110, 111) reaches it exactly.");
  q("c5", "Unit 5 · Entropy",
    "The entropy of a source with M symbols is maximum when",
    ["all symbols are equally likely, giving log₂M", "one symbol has probability 1",
     "the probabilities are powers of 1/2", "M is a power of 2"],
    "H ≤ log₂M, with equality for equiprobable symbols. A certain symbol gives H = 0.");
  q("c5", "Unit 5 · Block codes",
    "A linear block code has minimum distance 5. It can correct up to",
    ["2 errors", "4 errors", "5 errors", "1 error"],
    "Correct ⌊(d_min − 1)/2⌋ = 2; detect d_min − 1 = 4.");
  q("c5", "Unit 5 · Hamming",
    "The (7,4) Hamming code has a code rate of",
    ["4/7 and corrects any single error", "7/4 and corrects two errors",
     "3/7 and detects one error only", "4/7 and corrects two errors"],
    "k/n = 4/7; d_min = 3, so it corrects one error (or detects two).");

  /* ===================== C6 · Unit 6 ===================== */
  q("c6", "Unit 6 · Clause order",
    "In which logical order does a database evaluate these clauses?",
    ["FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY", "SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY",
     "FROM, GROUP BY, WHERE, HAVING, SELECT, ORDER BY", "FROM, WHERE, SELECT, GROUP BY, HAVING, ORDER BY"],
    "That is why WHERE cannot use aggregates or SELECT aliases, while HAVING and ORDER BY can.");
  q("c6", "Unit 6 · WHERE vs HAVING",
    "To list departments whose average salary exceeds 55000, the condition AVG(salary) &gt; 55000 must go in",
    ["HAVING", "WHERE", "ORDER BY", "the SELECT list"],
    "Aggregates are computed per group, after WHERE has run. HAVING filters groups.");
  q("c6", "Unit 6 · NULL",
    EMP + "What does <code>SELECT COUNT(*) FROM employees WHERE dept_id = NULL</code> return?",
    ["0", "1", "6", "an error"],
    "Any comparison with NULL is UNKNOWN, so no row qualifies. Use IS NULL, which finds Neha.");
  q("c6", "Unit 6 · COUNT",
    EMP + "What do <code>COUNT(*)</code>, <code>COUNT(dept_id)</code> and <code>COUNT(DISTINCT salary)</code> return?",
    ["6, 5, 5", "6, 6, 6", "5, 5, 5", "6, 5, 6"],
    "COUNT(*) counts rows; COUNT(col) skips NULLs; DISTINCT merges the two 60000s. (Run on SQLite.)");
  q("c6", "Unit 6 · BETWEEN",
    EMP + "How many rows does <code>WHERE salary BETWEEN 50000 AND 60000</code> return?",
    ["4", "2", "3", "5"],
    "BETWEEN is inclusive: 50000, 60000, 60000 and 52000.");
  q("c6", "Unit 6 · LIKE",
    "The pattern <code>LIKE '_e%'</code> matches names whose",
    ["second letter is e", "first letter is e", "last letter is e", "name contains exactly two letters"],
    "_ matches exactly one character and % any run of characters. Here: Meera, Dev, Neha.");
  q("c6", "Unit 6 · Commands",
    "Which statement removes all rows but keeps the table's structure, and is classed as DDL?",
    ["TRUNCATE", "DELETE", "DROP", "ALTER"],
    "TRUNCATE is DDL (fast, usually no rollback). DELETE is DML and can use WHERE; DROP removes the table itself.");

  /* ===================== C7 · Unit 7 ===================== */
  q("c7", "Unit 7 · Joins",
    EMP + "How many rows does <code>employees INNER JOIN departments ON e.dept_id = d.dept_id</code> return?",
    ["5", "6", "4", "24"],
    "Neha (NULL dept) and HR (no staff) have no match. LEFT JOIN from employees gives 6; CROSS JOIN gives 24.");
  q("c7", "Unit 7 · Joins",
    EMP + "How many rows does a FULL OUTER JOIN of employees and departments on dept_id return?",
    ["7", "6", "5", "10"],
    "5 matched rows + Neha (no department) + HR (no employee) = 7. (Run on SQLite 3.51.)");
  q("c7", "Unit 7 · Joins",
    "A LEFT JOIN from employees to departments is followed by <code>WHERE d.dept_name &lt;&gt; 'IT'</code>. What happens to employees with no department?",
    ["They disappear, because NULL &lt;&gt; 'IT' is not true", "They are kept with NULL department",
     "The query raises an error", "They are counted twice"],
    "A WHERE test on the right table removes the NULL-extended rows: the LEFT JOIN behaves like an inner join. Put the test in ON instead.");
  q("c7", "Unit 7 · NOT IN",
    EMP + "<code>SELECT dept_name FROM departments WHERE dept_id NOT IN (SELECT dept_id FROM employees)</code> returns",
    ["no rows", "HR", "HR and NULL", "all four departments"],
    "The subquery contains a NULL, so every NOT IN test is UNKNOWN. NOT EXISTS, or filtering IS NOT NULL, returns HR.");
  q("c7", "Unit 7 · Nth highest",
    EMP + "What does <code>SELECT MAX(salary) FROM employees WHERE salary &lt; (SELECT MAX(salary) FROM employees)</code> return?",
    ["60000", "70000", "52000", "50000"],
    "The highest salary below 70000: the second highest, 60000.");
  q("c7", "Unit 7 · Ranking",
    EMP + "Ordered by salary DESC, what are Neha's (52000) RANK() and DENSE_RANK()?",
    ["RANK 4, DENSE_RANK 3", "RANK 3, DENSE_RANK 3", "RANK 4, DENSE_RANK 4", "RANK 3, DENSE_RANK 4"],
    "70000 → 1; the two 60000s tie at 2; RANK then skips to 4, DENSE_RANK continues at 3.");
  q("c7", "Unit 7 · Set operators",
    "What is the difference between UNION and UNION ALL?",
    ["UNION removes duplicate rows; UNION ALL keeps them", "UNION ALL removes duplicates; UNION keeps them",
     "UNION needs the same column names; UNION ALL does not", "There is none"],
    "UNION ALL is faster because it skips the duplicate-removal step. Here: UNION gives 5 rows, UNION ALL 10.");

  /* ===================== C8 · Unit 8 ===================== */
  q("c8", "Unit 8 · Keys",
    "Which statement about a primary key is true?",
    ["It must be unique and cannot be NULL", "A table can have several primary keys",
     "It may contain one NULL value", "It must be a single column"],
    "One primary key per table, unique and NOT NULL; it can be composite. UNIQUE columns usually allow NULLs.");
  q("c8", "Unit 8 · Normal forms",
    "An employee table stores emp_id, dept_id and dept_name, where dept_name depends on dept_id. This violates",
    ["3NF (a transitive dependency)", "1NF (non-atomic values)", "2NF (a partial dependency)", "no normal form"],
    "emp_id → dept_id → dept_name is transitive. Move dept_name to a departments table.");
  q("c8", "Unit 8 · ACID",
    "A mobile recharge must debit the wallet and credit the balance together, or not at all. This is the ACID property of",
    ["atomicity", "consistency", "isolation", "durability"],
    "Atomicity = all or nothing. Durability = survives a crash after commit; isolation = no interference between transactions.");

  /* ===================== C9 · Unit 9 ===================== */
  q("c9", "Unit 9 · Permissions",
    "<code>chmod 754 script.sh</code> gives the permissions",
    ["rwxr-xr--", "rwxr-xr-x", "rw-r--r--", "rwxrw-r--"],
    "7 = rwx (owner), 5 = r-x (group), 4 = r-- (others).");
  q("c9", "Unit 9 · Commands",
    "Which command shows the listening TCP and UDP ports and the processes that own them?",
    ["ss -tulpn", "ping -c 4", "df -h", "traceroute"],
    "ss (or netstat) with t = TCP, u = UDP, l = listening, p = process, n = numeric.");
  q("c9", "Unit 9 · Commands",
    "Which command follows a log file as new lines are written to it?",
    ["tail -f app.log", "head -n 20 app.log", "cat app.log | wc -l", "grep -c app.log"],
    "tail -f keeps the file open and prints new lines as they arrive.");

  // counts
  sections.forEach((s) => { s.count = questions.filter((x) => x.s === s.id).length; });
  return { sections, questions };
})();
