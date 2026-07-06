// ─────────────────────────────────────────────────────────────
// All copy lives here. Anything marked "REPLACE ME" needs your
// real content; everything else is editable but works as-is.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: "Aidan Mark Keolamaikai Gallagher",
  shortName: "Aidan Gallagher",
  firstName: "AIDAN",
  lastName: "GALLAGHER",
  email: "aidangallagher@sandiego.edu",
  taglines: [
    "CS + PHYSICS · USD '27",
    "EXOPLANET SPECTROSCOPY",
    "PROFESSIONAL LIGHT-SPLITTER",
  ],
};

// "Who I am" — pinned statements, played in order as you scroll.
// `em` words get the band color + heavy font weight.
export const BIO_STATEMENTS = [
  { pre: "Most people see", em: "white light.", post: "" },
  { pre: "I see", em: "seven things", post: "at once." },
  { pre: "CS + Physics at the", em: "University of San Diego,", post: "class of 2027." },
  { pre: "I make software", em: "hallucinate starlight", post: "for exoplanet science." },
  { pre: "Goalkeeper since forever —", em: "reflexes first,", post: "theory always." },
  { pre: "Off the clock:", em: "heavy barbells, production chains,", post: "and rock at full volume." },
  { pre: "Everything interesting happens when you", em: "split things apart.", post: "" },
];

export const WORLDS = [
  {
    id: "scalesim",
    kicker: "EXPERIMENT 01 / RESEARCH — USD PHYSICS",
    title: "SCALESim",
    lede: "Teaching software to hallucinate starlight.",
    body:
      "SCALES — Slicer Combined with Array of Lenslets for Exoplanet Spectroscopy — will directly " +
      "image young planetary-mass companions from Keck. I develop and validate the scalessim " +
      "analysis pipeline: synthetic scenes with injected stellar and planetary spectra on the " +
      "1.9–5.3µm grid, rectified into wavelength-resolved data cubes, then injection-recovery " +
      "tests and aperture photometry across the K, L, and M bands to prove we can pull faint " +
      "companions back out. Fake starlight now, so the real instrument works later.",
    tags: ["KECK / SCALES", "1.9–5.3µm", "INJECTION–RECOVERY", "DATA CUBES", "PYTHON + PHOTUTILS"],
    viz: "cube", // animated data-cube slice visual
  },
  {
    id: "torrey",
    kicker: "EXPERIMENT 02 / FOUNDER",
    title: "Torrey Studio",
    lede: "Copywriting and web design under one roof.",
    body:
      "Words and websites, built to pull their weight. " +
      "REPLACE ME — what problem it solves, who it's for, current status " +
      "(building / launched / taking clients), any early wins.",
    tags: ["FOUNDER", "COPYWRITING", "WEB DESIGN"],
    viz: "grid", // generative grid visual
    link: { label: "VISIT TORREY STUDIO", url: "#REPLACE-ME-torrey-url" },
  },
];

export const OFF_CLOCK = [
  {
    id: "lift",
    num: "01",
    title: "PROGRESSIVE OVERLOAD",
    sub: "10 sets of 10. On purpose.",
    body:
      "Structured training, not vibes — I've run German Volume Training blocks and care about " +
      "program design the way I care about pipeline design. Same discipline, heavier objects.",
    stat: { label: "GVT PROTOCOL", value: "10×10" },
    viz: "gvt",
  },
  {
    id: "keeper",
    num: "02",
    title: "LAST LINE OF DEFENSE",
    sub: "Goalkeeper, whole life.",
    body:
      "Every save is a physics problem with a deadline: trajectory, angle, reaction window. " +
      "Played between the posts since I could walk — it's where I learned to love pressure.",
    stat: { label: "MENTALITY", value: "CLEAN SHEET" },
    viz: "keeper",
  },
  {
    id: "rust",
    num: "03",
    title: "TRUST NO ONE ON WIPE DAY",
    sub: "Rust, on Xbox. Yes, really.",
    body:
      "Survival, base-building, raid defense. It's resource management with consequences — " +
      "the same strategic budgeting brain, just pointed at scrap metal instead of CPU cycles.",
    stat: { label: "THREAT LEVEL", value: "ONLINE" },
    viz: "inventory",
  },
  {
    id: "factory",
    num: "04",
    title: "THE FACTORY MUST GROW",
    sub: "Throughput brain, always on.",
    body:
      "Factorio-style logistics sims are my comfort genre: production chains, bottleneck " +
      "hunting, resource flow. Playing them well is systems engineering wearing a costume.",
    stat: { label: "BOTTLENECKS", value: "HUNTED" },
    viz: "belt",
  },
  {
    id: "hair",
    num: "05",
    title: "GROWTH ARC",
    sub: "4a/4b coils, in progress.",
    body:
      "Currently growing it out. Wolf cut under active consideration. Personal style is " +
      "self-expression with a longer feedback loop than code — you commit and wait months.",
    stat: { label: "WOLF CUT STATUS", value: "PENDING" },
    viz: "coil",
  },
  {
    id: "debate",
    num: "06",
    title: "PICK A FIGHT",
    sub: "First principles or nothing.",
    body:
      "Casual intellectual sparring is a hobby. Evolutionary biology, antitrust, platform " +
      "monopolies — I've read more of U.S. v. Google than any undergrad reasonably should.",
    stat: { label: "OPENING MOVES", value: "↓" },
    viz: "takes",
    takes: [
      "Default placement was the whole ballgame in U.S. v. Google.",
      "Group selection is doing way too much work in pop-sci biology.",
      "A platform monopoly isn't evil — it's an equilibrium. Argue.",
      "Sexual selection explains more of culture than anyone admits.",
      "Remedies matter more than verdicts. Fight me.",
    ],
  },
];

export const ELSEWHERE = [
  {
    label: "THE RESUME VERSION",
    sub: "my buttoned-up CS / research portfolio",
    url: "#REPLACE-ME-portfolio-url",
    big: true,
  },
  {
    label: "GITHUB",
    sub: "@AidanGallagher23",
    url: "https://github.com/AidanGallagher23",
  },
  {
    label: "LINKEDIN",
    sub: "/in/aidan-gallagher-390556242",
    url: "https://www.linkedin.com/in/aidan-gallagher-390556242/",
  },
  {
    label: "TORREY STUDIO",
    sub: "REPLACE ME — studio site, if live",
    url: "#REPLACE-ME-torrey-url",
  },
];

// Spectral band system — the site's whole color logic.
export const BANDS = {
  violet: "#9D4DFF",
  blue: "#4D7CFF",
  cyan: "#00E5FF",
  green: "#45FFA0",
  yellow: "#FFD84D",
  orange: "#FF8A3D",
  red: "#FF4D5E",
  ir: "#B3222E",
};

export const SPECTRUM_STOPS = [
  BANDS.violet,
  BANDS.blue,
  BANDS.cyan,
  BANDS.green,
  BANDS.yellow,
  BANDS.orange,
  BANDS.red,
];
