// 5G and mobile communication MCQ bank (50) for the Vodafone Idea online assessment. Source: "5G and Mobile
// for the OA" notes (Units 1 to 10). In every q(...) call the CORRECT option is listed first; the app
// shuffles the options on screen, so position in this file means nothing.
window.QUIZ_MOBILE = (() => {
  const sections = [
    { id: "m1", part: "A", title: "Generations 1G to 5G, India", src: "Notes Unit 1" },
    { id: "m2", part: "A", title: "Reuse, S/I, trunking, handoff, splitting", src: "Notes Unit 2" },
    { id: "m3", part: "A", title: "Path loss and link budget", src: "Notes Unit 3" },
    { id: "m4", part: "A", title: "Fading, Doppler and diversity", src: "Notes Unit 4" },
    { id: "m5", part: "A", title: "Multiple access, OFDM, CDMA", src: "Notes Unit 5" },
    { id: "m6", part: "B", title: "GSM, GPRS, IS-95, UMTS", src: "Notes Unit 6" },
    { id: "m7", part: "B", title: "LTE radio and the EPC", src: "Notes Unit 7" },
    { id: "m8", part: "C", title: "5G NR, the 5G core, NSA/SA, slicing", src: "Notes Units 8 and 9" },
    { id: "m9", part: "C", title: "Planning, KPIs and optimisation", src: "Notes Unit 10" },
  ];
  const questions = [];
  const q = (s, ref, stem, o, why) =>
    questions.push({ n: questions.length + 1, s, q: stem, o, a: 0, why, ref });

  /* ===================== M1 · Unit 1 ===================== */
  q("m1", "Unit 1 · Generations",
    "Which generation was the first to carry voice only as IP packets, with no circuit-switched core?",
    ["4G (LTE)", "3G (UMTS)", "2.5G (GPRS)", "2G (GSM)"],
    "LTE's EPC is all-IP; voice is VoLTE over IMS (or CSFB to 2G/3G). UMTS still had a circuit domain.");
  q("m1", "Unit 1 · Generations",
    "Which pairing of system and multiple-access scheme is correct?",
    ["GSM: TDMA on FDMA carriers", "AMPS: CDMA", "IS-95: OFDMA", "LTE uplink: OFDMA"],
    "AMPS = FDMA, IS-95 = CDMA, LTE uplink = SC-FDMA (OFDMA is the LTE downlink).");
  q("m1", "Unit 1 · Generations",
    "The ITU requirement set for 5G is called",
    ["IMT-2020", "IMT-Advanced", "IMT-2000", "3GPP Release 8"],
    "IMT-2000 = 3G, IMT-Advanced = 4G, IMT-2020 = 5G. Rel 8 is the first LTE release; Rel 15 the first NR release.");
  q("m1", "Unit 1 · India",
    "Which band is the main mid-band 5G capacity layer used by Indian operators?",
    ["n78 (3.3 GHz range)", "n28 (700 MHz)", "n258 (26 GHz)", "Band 3 (1800 MHz)"],
    "n78 is mid-band TDD, the coverage-capacity workhorse. n28 is the low-band coverage layer, n258 mmWave hotspots; band 3 is LTE.");

  /* ===================== M2 · Unit 2 ===================== */
  q("m2", "Unit 2 · Cluster size",
    "Which of these is NOT a valid hexagonal cluster size N = i² + ij + j²?",
    ["6", "3", "7", "12"],
    "Valid sizes are 1, 3, 4, 7, 9, 12, 13, 19, 21 … 5, 6, 8 and 10 cannot be made.");
  q("m2", "Unit 2 · Reuse ratio",
    "For a cluster size N = 7, the co-channel reuse ratio Q = D/R is about",
    ["4.58", "3.46", "7", "2.65"],
    "Q = √(3N) = √21 = 4.58. (3.46 is N = 4; 2.65 = √7 is D in units of the centre spacing.)");
  q("m2", "Unit 2 · S/I",
    "An omnidirectional system has N = 7 and path-loss exponent n = 4. With six first-tier interferers, S/I is about",
    ["18.7 dB", "13.8 dB", "23.4 dB", "15.6 dB"],
    "(√21)^4 / 6 = 441 / 6 = 73.5 → 10 log 73.5 = 18.66 dB.");
  q("m2", "Unit 2 · S/I",
    "A system needs S/I ≥ 15 dB and the path-loss exponent is 3. What is the smallest cluster size that works?",
    ["12", "7", "9", "4"],
    "N = 7: 96.3/6 → 12.05 dB. N = 9: 140.3/6 → 13.7 dB. N = 12: 6³/6 = 36 → 15.56 dB, the first that passes.");
  q("m2", "Unit 2 · Sectoring",
    "Replacing omni antennas with 120° sectors changes the number of first-tier co-channel interferers from 6 to",
    ["2", "3", "1", "4"],
    "120° sectors: 2 interferers; 60° sectors: 1. S/I improves, at the cost of trunking efficiency and more handoffs.");
  q("m2", "Unit 2 · Trunking",
    "Each user makes 2 calls per hour averaging 3 minutes. How much traffic do 100 users offer?",
    ["10 Erlangs", "6 Erlangs", "100 Erlangs", "0.1 Erlangs"],
    "A_u = 2 × 3/60 = 0.1 E per user; 100 users = 10 E.");
  q("m2", "Unit 2 · Erlang B",
    "With C = 2 channels and A = 1 Erlang offered, the Erlang B blocking probability is",
    ["0.2", "0.5", "0.33", "0.1"],
    "(A²/2!) / (1 + A + A²/2!) = 0.5 / 2.5 = 0.2.");
  q("m2", "Unit 2 · Handoff",
    "Soft handoff, in which the mobile is connected to two base stations at once, is used in",
    ["IS-95 and WCDMA", "GSM", "LTE", "AMPS"],
    "Soft handoff needs frequency reuse 1 and RAKE combining, so it exists only in CDMA systems. GSM, LTE and NR use hard handover.");

  /* ===================== M3 · Unit 3 ===================== */
  q("m3", "Unit 3 · Free space",
    "The free-space path loss at 1 km and 900 MHz is about",
    ["91.5 dB", "59.1 dB", "103.3 dB", "120.7 dB"],
    "32.44 + 20 log 1 + 20 log 900 = 32.44 + 0 + 59.08 ≈ 91.5 dB. (103.3 dB is 3.5 GHz, 120.7 dB is 26 GHz.)");
  q("m3", "Unit 3 · Free space",
    "In free space, doubling the distance increases the path loss by",
    ["6 dB", "3 dB", "12 dB", "20 dB"],
    "Loss ∝ d², so 20 log 2 ≈ 6 dB per doubling (20 dB per decade). The two-ray model gives 12 dB.");
  q("m3", "Unit 3 · dBm",
    "A base station transmits 20 W. In dBm this is about",
    ["43 dBm", "13 dBm", "20 dBm", "33 dBm"],
    "10 log(20 000 mW) = 43 dBm. 1 W = 30 dBm; ×20 adds 13 dB.");
  q("m3", "Unit 3 · Noise",
    "The thermal noise power in a 20 MHz channel (no noise figure) is about",
    ["−101 dBm", "−174 dBm", "−131 dBm", "−94 dBm"],
    "−174 dBm/Hz + 10 log(20 × 10⁶) = −174 + 73 = −101 dBm. Adding a 7 dB NF gives −94 dBm.");
  q("m3", "Unit 3 · Mechanisms",
    "Signal reaching a user hidden behind a building, by bending around its roof edge, is due to",
    ["diffraction", "reflection", "scattering", "refraction in the ionosphere"],
    "Diffraction bends waves around sharp edges into the shadow region (knife-edge model).");

  /* ===================== M4 · Unit 4 ===================== */
  q("m4", "Unit 4 · Doppler",
    "A car moves at 72 km/h towards a 900 MHz base station. The maximum Doppler shift is",
    ["60 Hz", "20 Hz", "216 Hz", "6 Hz"],
    "v = 20 m/s, λ = 3×10⁸/9×10⁸ = 0.333 m; f_m = v/λ = 60 Hz.");
  q("m4", "Unit 4 · Coherence time",
    "With a maximum Doppler shift of 60 Hz, the coherence time (0.423/f_m rule) is about",
    ["7 ms", "17 ms", "0.7 ms", "70 ms"],
    "0.423 / 60 = 7.05 ms.");
  q("m4", "Unit 4 · Coherence bandwidth",
    "The RMS delay spread is 1 µs. The coherence bandwidth for 50% correlation is about",
    ["200 kHz", "20 kHz", "1 MHz", "5 MHz"],
    "B_c ≈ 1/(5σ) = 1/(5 × 10⁻⁶) = 200 kHz. For 90% correlation, 1/(50σ) = 20 kHz.");
  q("m4", "Unit 4 · Fading types",
    "A signal whose bandwidth is much larger than the coherence bandwidth experiences",
    ["frequency-selective fading", "flat fading", "fast fading", "no fading"],
    "B_s > B_c means different frequencies fade differently, causing ISI. Fast vs slow depends on Doppler, not bandwidth.");
  q("m4", "Unit 4 · Rician",
    "A Rician channel with K factor = 0 (−∞ dB) is the same as",
    ["a Rayleigh channel", "a channel with no fading", "an AWGN channel", "a log-normal shadowing channel"],
    "K = LOS power / scattered power. No LOS component leaves pure Rayleigh fading.");

  /* ===================== M5 · Unit 5 ===================== */
  q("m5", "Unit 5 · SC-FDMA",
    "LTE uses SC-FDMA rather than OFDMA in the uplink mainly to",
    ["reduce the peak-to-average power ratio at the phone", "increase the peak downlink rate",
     "remove the need for a cyclic prefix", "allow soft handover"],
    "Lower PAPR lets the phone's power amplifier run efficiently, saving battery and cost.");
  q("m5", "Unit 5 · OFDM",
    "The main purpose of the cyclic prefix in OFDM is to",
    ["absorb multipath delay spread so there is no intersymbol interference", "reduce the PAPR",
     "carry the pilot symbols", "increase the subcarrier spacing"],
    "A CP longer than the delay spread keeps subcarriers orthogonal, so a one-tap equaliser per subcarrier suffices.");
  q("m5", "Unit 5 · OFDM",
    "With 15 kHz subcarrier spacing, the useful OFDM symbol duration (without CP) is",
    ["66.7 µs", "15 µs", "71.4 µs", "4.7 µs"],
    "T_u = 1/Δf = 1/15 000 = 66.7 µs. Adding the ~4.7 µs normal CP gives ~71.4 µs.");
  q("m5", "Unit 5 · CDMA",
    "IS-95 spreads 9.6 kbps speech to 1.2288 Mcps. The processing gain is",
    ["128 (21 dB)", "64 (18 dB)", "256 (24 dB)", "1228 (31 dB)"],
    "1 228 800 / 9600 = 128; 10 log 128 ≈ 21 dB.");
  q("m5", "Unit 5 · Duplexing",
    "Why is TDD well suited to massive MIMO?",
    ["Uplink and downlink share a frequency, so the base station can use uplink pilots to estimate the downlink channel",
     "TDD needs no synchronisation between base stations",
     "TDD always gives more downlink capacity than FDD",
     "TDD removes the need for a cyclic prefix"],
    "Channel reciprocity in TDD avoids the huge downlink feedback a 64-antenna array would otherwise need.");

  /* ===================== M6 · Unit 6 ===================== */
  q("m6", "Unit 6 · GSM radio",
    "A GSM carrier is",
    ["200 kHz wide with 8 time slots", "30 kHz wide with 3 time slots", "1.25 MHz wide with 64 codes", "5 MHz wide with 15 slots"],
    "GSM: 200 kHz, 8 TDMA slots, 270.833 kbps, GMSK. 30 kHz/3 slots is IS-136; 1.25 MHz is IS-95; 5 MHz is WCDMA.");
  q("m6", "Unit 6 · GSM radio",
    "The GSM TDMA frame duration is",
    ["4.615 ms", "577 µs", "10 ms", "120 ms"],
    "8 slots × 576.9 µs = 4.615 ms. 120 ms is the 26-frame traffic multiframe; 10 ms is the LTE frame.");
  q("m6", "Unit 6 · GSM architecture",
    "Which GSM database issues the TMSI and holds temporary data for subscribers currently in its MSC area?",
    ["VLR", "HLR", "AuC", "EIR"],
    "VLR = visitor (temporary). HLR = permanent subscriber record, AuC = K_i and triplets, EIR = IMEI lists.");
  q("m6", "Unit 6 · GSM security",
    "In GSM, the SIM computes the authentication response SRES using",
    ["A3 with K_i and RAND", "A5 with K_c", "A8 with the IMEI", "A3 with the TMSI"],
    "SRES = A3(K_i, RAND); K_c = A8(K_i, RAND); A5 ciphers the air interface with K_c.");
  q("m6", "Unit 6 · UMTS",
    "WCDMA (UMTS) uses a chip rate of",
    ["3.84 Mcps on 5 MHz carriers", "1.2288 Mcps on 1.25 MHz carriers", "270.833 kbps on 200 kHz carriers", "15 kHz subcarriers"],
    "WCDMA: 5 MHz, 3.84 Mcps, 1500 Hz power control, Node B + RNC.");

  /* ===================== M7 · Unit 7 ===================== */
  q("m7", "Unit 7 · EPC",
    "In LTE, which node allocates the UE's IP address and connects to external packet networks?",
    ["P-GW", "MME", "S-GW", "eNodeB"],
    "The P-GW (PDN gateway) allocates the IP and sits on SGi. The MME is control-only; the S-GW is the mobility anchor.");
  q("m7", "Unit 7 · EPC",
    "Which LTE node handles NAS signalling, authentication with the HSS and paging of idle UEs, but never carries user data?",
    ["MME", "S-GW", "PCRF", "P-GW"],
    "The MME is the control-plane node; user data goes eNB → S-GW → P-GW.");
  q("m7", "Unit 7 · Radio",
    "How many resource blocks does a 10 MHz LTE carrier have?",
    ["50", "100", "55", "25"],
    "1.4/3/5/10/15/20 MHz → 6/15/25/50/75/100 RBs. 50 RBs × 180 kHz = 9 MHz occupied.");
  q("m7", "Unit 7 · Radio",
    "An LTE resource block is",
    ["12 subcarriers (180 kHz) for one 0.5 ms slot", "14 subcarriers for one 1 ms subframe",
     "12 subcarriers (360 kHz) for one 1 ms subframe", "1 subcarrier for one OFDM symbol"],
    "RB = 12 × 15 kHz = 180 kHz over a 0.5 ms slot (7 symbols, normal CP). 1 subcarrier × 1 symbol is a resource element.");
  q("m7", "Unit 7 · Radio",
    "The LTE scheduling interval (TTI) is",
    ["1 ms", "0.5 ms", "10 ms", "2 ms"],
    "TTI = one subframe = 1 ms. The slot is 0.5 ms, the frame 10 ms; 2 ms is the HSDPA TTI.");
  q("m7", "Unit 7 · Voice",
    "VoLTE calls are set up using",
    ["SIP through the IMS", "the MSC over the A interface", "SS7 ISUP from the eNodeB", "circuit-switched fallback only"],
    "VoLTE = voice as IP, signalled with SIP via the IMS (P-, I-, S-CSCF), on a QCI 1 bearer.");

  /* ===================== M8 · Units 8 and 9 ===================== */
  q("m8", "Unit 8 · Targets",
    "Which is the IMT-2020 (5G) target for connection density?",
    ["10⁶ devices per km²", "10⁴ devices per km²", "10⁹ devices per km²", "1000 devices per cell"],
    "mMTC target: one million devices per km². Peak rate 20 Gbps DL; URLLC latency 1 ms.");
  q("m8", "Unit 8 · Numerology",
    "In NR numerology μ = 1, the subcarrier spacing and slot length are",
    ["30 kHz and 0.5 ms", "15 kHz and 1 ms", "60 kHz and 0.25 ms", "30 kHz and 1 ms"],
    "Δf = 15 × 2^μ kHz; slot = 1/2^μ ms (14 symbols). μ = 1 is typical for n78.");
  q("m8", "Unit 8 · Coding",
    "5G NR uses which channel codes for data and for control channels?",
    ["LDPC for data, Polar for control", "Turbo for data, Polar for control",
     "Polar for data, LDPC for control", "Turbo for data, convolutional for control"],
    "LTE used Turbo (data) and tail-biting convolutional (control); NR switched to LDPC and Polar.");
  q("m8", "Unit 8 · Spectrum",
    "The maximum NR carrier bandwidth in FR2 (mmWave) is",
    ["400 MHz", "100 MHz", "20 MHz", "1 GHz"],
    "FR1 allows up to 100 MHz; FR2 up to 400 MHz.");
  q("m8", "Unit 9 · 5G core",
    "Which 5G core function handles PDU sessions and allocates the UE's IP address?",
    ["SMF", "AMF", "UPF", "AUSF"],
    "SMF = session management (and UPF control). AMF = registration and mobility; UPF = user data forwarding; AUSF = authentication.");
  q("m8", "Unit 9 · 5G core",
    "Which 5G core function lets other network functions register and discover each other's services?",
    ["NRF", "NSSF", "NEF", "PCF"],
    "The NF Repository Function is the service registry of the SBA. NSSF picks slices; NEF exposes capabilities; PCF does policy.");
  q("m8", "Unit 9 · NSA vs SA",
    "In 5G non-standalone (Option 3x / EN-DC) deployment,",
    ["the LTE eNB is the anchor and the core is the 4G EPC", "the gNB connects to the 5G core alone",
     "network slicing is fully supported", "voice must use VoNR"],
    "NSA adds NR as a secondary node to LTE over the EPC. Slicing, URLLC and VoNR need SA with the 5GC.");
  q("m8", "Unit 9 · Security",
    "What is SUCI in 5G?",
    ["The subscriber's permanent ID encrypted with the home network's public key", "A temporary ID like the GUTI",
     "The equipment identity (IMEI)", "The slice identifier"],
    "SUCI = concealed SUPI, so the IMSI is never sent in clear and IMSI catchers fail.");

  /* ===================== M9 · Unit 10 ===================== */
  q("m9", "Unit 10 · Measurements",
    "A drive test shows RSRP of −75 dBm but SINR of −2 dB in one area. The most likely cause is",
    ["interference (overshooting cells or pilot pollution)", "a coverage hole", "the UE being too far from the site", "low base-station transmit power"],
    "Strong RSRP rules out a coverage problem; poor SINR with good RSRP points to interference.");
  q("m9", "Unit 10 · KPIs",
    "Call setup success rate belongs to which KPI family?",
    ["Accessibility", "Retainability", "Integrity", "Mobility"],
    "Accessibility = can users get on (RRC, E-RAB, CSSR). Retainability = drops; integrity = throughput/latency; mobility = handovers.");
  q("m9", "Unit 10 · KPIs",
    "RRC setup success is 99.5% and E-RAB setup success is 99.0%. The CSSR is about",
    ["98.5%", "99.25%", "99.0%", "97.5%"],
    "CSSR = RRC success × E-RAB success = 0.995 × 0.990 = 0.985.");
  q("m9", "Unit 10 · Handover",
    "Which measurement event normally triggers an intra-frequency handover in LTE and NR?",
    ["A3: a neighbour becomes better than the serving cell by an offset", "A1: serving cell better than a threshold",
     "A2: serving cell worse than a threshold", "B1: inter-RAT neighbour better than a threshold"],
    "A3 with hysteresis and time-to-trigger is the standard trigger. B1 is used to add the NR leg in EN-DC.");

  // counts
  sections.forEach((s) => { s.count = questions.filter((x) => x.s === s.id).length; });
  return { sections, questions };
})();
