/**
 * Raw post data representing the platform's content store.
 * In production this would be fetched from an API / CDN-cached endpoint.
 *
 * Fields:
 *   id        - unique post identifier
 *   category  - matches a CATEGORIES id
 *   title     - headline text
 *   body      - preview body copy
 *   author    - handle string
 *   avatar    - 2-char initials for avatar fallback
 *   likes     - total like count
 *   comments  - total comment count
 *   reposts   - total repost count
 *   time      - relative time string (e.g. "2h")
 *   tags      - array of tag strings (no leading #)
 *   trending  - boolean; independently curated trending flag
 */
const RAW_POSTS = [
  // ── TECHNOLOGY ────────────────────────────────────────────────────────────
  {
    id: 1, category: "tech",
    title: "OpenAI Unveils GPT-5 With Reasoning Leaps That Stun Researchers",
    body: "The company released benchmark results showing unprecedented performance across mathematics, code generation, and multi-step reasoning tasks. Early testers describe the jump as qualitative, not merely incremental.",
    author: "@neural_beat", avatar: "NB",
    likes: 142800, comments: 8940, reposts: 31200, time: "2h",
    tags: ["AI", "GPT5", "OpenAI"], trending: true,
  },
  {
    id: 2, category: "tech",
    title: "Apple Vision Pro 2 Hits $2,499 — Preorders Crash Website in Minutes",
    body: "Apple confirmed the second-generation headset ships in six weeks. The device features a 30% lighter frame, all-day battery life, and a new spatial audio chipset that testers call immersive.",
    author: "@apple_insider", avatar: "AI",
    likes: 98400, comments: 5210, reposts: 22100, time: "4h",
    tags: ["Apple", "VisionPro", "AR"], trending: true,
  },
  {
    id: 3, category: "tech",
    title: "Rust Officially Joins Linux Kernel — A New Era for System Programming",
    body: "After years of debate, the Linux kernel has accepted Rust as a second implementation language alongside C. Supporters argue this will drastically reduce memory safety bugs in critical infrastructure.",
    author: "@kernelwatch", avatar: "KW",
    likes: 67200, comments: 4100, reposts: 18900, time: "6h",
    tags: ["Rust", "Linux", "Systems"], trending: false,
  },
  {
    id: 4, category: "tech",
    title: "Quantum Computer Solves 50-Year-Old Cryptography Problem in 11 Seconds",
    body: "IBM's 1,000-qubit Condor processor achieved a factorization milestone that would take classical supercomputers thousands of years. Security experts are calling for immediate migration to post-quantum standards.",
    author: "@qbit_daily", avatar: "QD",
    likes: 211000, comments: 12000, reposts: 54000, time: "1h",
    tags: ["Quantum", "Crypto", "IBM"], trending: true,
  },

  // ── SPORTS ────────────────────────────────────────────────────────────────
  {
    id: 5, category: "sports",
    title: "Mbappe Scores Hat-Trick as Real Madrid Clinches Champions League Title",
    body: "A breathtaking final at Wembley saw Madrid overturn a two-goal deficit with 20 minutes remaining. Mbappe's winner came in the 94th minute on a trademark left-foot strike from outside the area.",
    author: "@goals_unlimited", avatar: "GU",
    likes: 334000, comments: 21000, reposts: 88000, time: "3h",
    tags: ["Football", "UCL", "Mbappe"], trending: true,
  },
  {
    id: 6, category: "sports",
    title: "Simone Biles Returns, Wins Gold in All-Around at World Championships",
    body: "The American gymnastics legend delivered a near-perfect performance, scoring a career-high 59.45 points and cementing her status as the greatest gymnast of all time across three separate Olympic cycles.",
    author: "@gymnast_watch", avatar: "GW",
    likes: 289000, comments: 17400, reposts: 71000, time: "5h",
    tags: ["Gymnastics", "Biles", "Gold"], trending: true,
  },
  {
    id: 7, category: "sports",
    title: "NBA Trade Deadline: Lakers Send LeBron to Golden State in Blockbuster",
    body: "The seismic trade sends LeBron James, Anthony Davis, and two first-round picks to the Warriors in exchange for Stephen Curry, Klay Thompson, and a reported $80M in salary cap relief.",
    author: "@hoops_wire", avatar: "HW",
    likes: 456000, comments: 33000, reposts: 120000, time: "30m",
    tags: ["NBA", "Lakers", "LeBron"], trending: true,
  },
  {
    id: 8, category: "sports",
    title: "Roger Federer Foundation Donates $100M to Youth Sports Globally",
    body: "The Swiss legend's charitable foundation announced its largest-ever grant, targeting grassroots sports access in 40 countries across Africa, South Asia, and Latin America.",
    author: "@tennis_world", avatar: "TW",
    likes: 178000, comments: 6800, reposts: 42000, time: "8h",
    tags: ["Federer", "Tennis", "Youth"], trending: false,
  },

  // ── ENTERTAINMENT ─────────────────────────────────────────────────────────
  {
    id: 9, category: "entertainment",
    title: "Christopher Nolan's New Film 'Odyssey' Breaks Pre-Sale Records Globally",
    body: "The 70mm epic, described as Nolan's most ambitious project to date, has already outsold the pre-release figures of Oppenheimer by 340% in the first 48 hours after trailer drop.",
    author: "@cinema_codex", avatar: "CC",
    likes: 201000, comments: 14200, reposts: 55000, time: "4h",
    tags: ["Nolan", "Film", "Cinema"], trending: true,
  },
  {
    id: 10, category: "entertainment",
    title: "Beyoncé Drops Surprise Double Album — Internet Goes Into Frenzy",
    body: "The 38-track project spans country, Afrobeat, and classical genres, released simultaneously with a 90-minute documentary on Prime Video. Streaming platforms report record concurrent listeners.",
    author: "@pop_seismograph", avatar: "PS",
    likes: 892000, comments: 64000, reposts: 310000, time: "1h",
    tags: ["Beyonce", "Music", "Album"], trending: true,
  },
  {
    id: 11, category: "entertainment",
    title: "Netflix Announces 'Dune: Prophecy' Season 2 — Shoots Begin Next Month",
    body: "The Bene Gesserit origin story has been renewed for a second season before the first has even concluded airing, a rare sign of confidence from Netflix's content leadership team.",
    author: "@streaming_wars", avatar: "SW",
    likes: 134000, comments: 8900, reposts: 38000, time: "6h",
    tags: ["Dune", "Netflix", "SciFi"], trending: false,
  },
  {
    id: 12, category: "entertainment",
    title: "Oscars 2026: 'Severance: The Movie' Sweeps With 7 Awards Including Best Picture",
    body: "The Apple TV+ adaptation dominated the ceremony, with director Ben Stiller accepting the Best Picture award to a standing ovation and a two-minute speech about the nature of work.",
    author: "@awards_circuit", avatar: "AC",
    likes: 267000, comments: 19000, reposts: 74000, time: "2h",
    tags: ["Oscars", "Awards", "Film"], trending: true,
  },

  // ── POLITICS ──────────────────────────────────────────────────────────────
  {
    id: 13, category: "politics",
    title: "EU Passes Landmark AI Governance Act — All Nations Must Comply by 2027",
    body: "The regulation introduces mandatory transparency reporting, algorithmic audits, and liability frameworks for high-risk AI systems. Tech companies have 18 months to achieve compliance or face fines up to 6% of global revenue.",
    author: "@policy_brief", avatar: "PB",
    likes: 87000, comments: 9200, reposts: 28000, time: "7h",
    tags: ["EU", "AI", "Regulation"], trending: true,
  },
  {
    id: 14, category: "politics",
    title: "G20 Summit Reaches Historic Climate Deal — $5T Green Fund Established",
    body: "After 72 hours of negotiations, all 20 member nations signed a binding agreement to phase out coal by 2032 and establish a loss-and-damage fund for climate-vulnerable nations.",
    author: "@world_dispatch", avatar: "WD",
    likes: 154000, comments: 11000, reposts: 47000, time: "9h",
    tags: ["G20", "Climate", "Green"], trending: true,
  },
  {
    id: 15, category: "politics",
    title: "India Launches First Crewed Moon Mission — National Celebration Erupts",
    body: "ISRO's Chandrayaan-4 successfully launched from Sriharikota carrying three astronauts on a 12-day lunar orbit mission, marking Asia's first crewed lunar mission and India's greatest space achievement.",
    author: "@isro_watch", avatar: "IW",
    likes: 432000, comments: 28000, reposts: 115000, time: "2h",
    tags: ["India", "ISRO", "Space"], trending: true,
  },
  {
    id: 16, category: "politics",
    title: "UN Security Council Votes to Expand Permanent Membership to 20 Nations",
    body: "The historic reform adds six new permanent members representing Africa, South America, and Southeast Asia, fundamentally restructuring global governance for the first time since 1945.",
    author: "@diplomat_desk", avatar: "DD",
    likes: 99000, comments: 7400, reposts: 31000, time: "12h",
    tags: ["UN", "Diplomacy", "Reform"], trending: false,
  },

  // ── SCIENCE ───────────────────────────────────────────────────────────────
  {
    id: 17, category: "science",
    title: "CERN Discovers Fifth Fundamental Force — Physics Textbooks Must Be Rewritten",
    body: "The long-hypothesized 'chromo-gravitational force' has been detected at the Large Hadron Collider with 8-sigma confidence — well beyond the standard 5-sigma discovery threshold.",
    author: "@particle_wire", avatar: "PW",
    likes: 317000, comments: 22000, reposts: 89000, time: "3h",
    tags: ["CERN", "Physics", "Force"], trending: true,
  },
  {
    id: 18, category: "science",
    title: "Mars Samples Reveal Microbial Fossil Evidence — Scientists Cautious but Stunned",
    body: "Perseverance rover samples returned by the Mars Sample Return mission show layered stromatolite-like structures that three independent lab teams say are most consistent with ancient biological activity.",
    author: "@nasa_feed", avatar: "NF",
    likes: 521000, comments: 38000, reposts: 143000, time: "1h",
    tags: ["Mars", "NASA", "Life"], trending: true,
  },
  {
    id: 19, category: "science",
    title: "DeepMind Solves Protein Folding for Entire Human Proteome in 48 Hours",
    body: "AlphaFold 4 has predicted high-confidence 3D structures for all 20,000+ human proteins in under two days, a feat that would have taken centuries using experimental methods.",
    author: "@biotech_signal", avatar: "BS",
    likes: 189000, comments: 13500, reposts: 56000, time: "5h",
    tags: ["DeepMind", "Biology", "AI"], trending: false,
  },
  {
    id: 20, category: "science",
    title: "First Human Brain Organoid Shows Spontaneous Learning Behavior in Lab",
    body: "Researchers at Johns Hopkins grew a cerebral organoid that spontaneously developed reinforcement learning patterns when exposed to reward stimuli, raising profound questions about consciousness.",
    author: "@neuro_dispatch", avatar: "ND",
    likes: 244000, comments: 17800, reposts: 67000, time: "4h",
    tags: ["Neuroscience", "Brain", "Lab"], trending: true,
  },

  // ── LIFESTYLE ─────────────────────────────────────────────────────────────
  {
    id: 21, category: "lifestyle",
    title: "'Slow Travel' Is Gen Z's Answer to Burnout — What It Means for Tourism",
    body: "Young travelers are booking 30+ day stays in single destinations instead of rapid city-hopping, forcing the hospitality industry to rethink its model around community, sustainability, and depth over breadth.",
    author: "@wander_index", avatar: "WI",
    likes: 76000, comments: 4200, reposts: 19000, time: "10h",
    tags: ["Travel", "GenZ", "Wellness"], trending: false,
  },
  {
    id: 22, category: "lifestyle",
    title: "The 4-Day Workweek Becomes Law in France — Europe Watches Closely",
    body: "The National Assembly passed the bill 312-88, making France the first G7 nation to legislate a 32-hour standard workweek. Productivity data from the two-year pilot phase showed a 14% increase in output per worker.",
    author: "@future_of_work", avatar: "FW",
    likes: 231000, comments: 16000, reposts: 62000, time: "6h",
    tags: ["Work", "France", "Policy"], trending: true,
  },
  {
    id: 23, category: "lifestyle",
    title: "Wearable Glucose Monitor Approved Without Prescription — A Health Revolution",
    body: "The FDA cleared the first over-the-counter continuous glucose monitor, allowing non-diabetic users to track metabolic health in real time. Nutritionists predict it will fundamentally change how people relate to food.",
    author: "@medtech_today", avatar: "MT",
    likes: 158000, comments: 11200, reposts: 44000, time: "8h",
    tags: ["Health", "Tech", "Wearable"], trending: false,
  },

  // ── BUSINESS ──────────────────────────────────────────────────────────────
  {
    id: 24, category: "business",
    title: "Nvidia Becomes First $5 Trillion Company — Jensen Huang Rings Bell",
    body: "The chipmaker's market cap crossed $5 trillion at 10:03 AM Eastern, driven by insatiable demand for H100 GPUs from AI training operations worldwide. Huang described it as 'a reflection of the intelligence economy.'",
    author: "@market_pulse", avatar: "MP",
    likes: 187000, comments: 13400, reposts: 51000, time: "2h",
    tags: ["Nvidia", "Stocks", "AI"], trending: true,
  },
  {
    id: 25, category: "business",
    title: "Amazon Acquires Anthropic for $40B — Largest AI Deal in History",
    body: "The deal gives Amazon full ownership of the Claude AI ecosystem and Anthropic's Constitutional AI research. Regulators in the US, EU, and UK have 90 days to review the acquisition.",
    author: "@dealflow_daily", avatar: "DF",
    likes: 423000, comments: 31000, reposts: 112000, time: "30m",
    tags: ["Amazon", "AI", "Acquisition"], trending: true,
  },
  {
    id: 26, category: "business",
    title: "Remote Work Permanently Reduces Office Demand — 40% of NYC Space Vacant",
    body: "A new Urban Land Institute report finds Manhattan office vacancy has stabilized at 40.2%, prompting the city to accelerate its office-to-residential conversion program for 200 buildings.",
    author: "@real_estate_now", avatar: "RN",
    likes: 94000, comments: 7100, reposts: 26000, time: "14h",
    tags: ["RemoteWork", "RealEstate"], trending: false,
  },

  // ── ART & DESIGN ──────────────────────────────────────────────────────────
  {
    id: 27, category: "art",
    title: "AI-Generated Portrait Sells for $4.2M at Christie's — Art World Erupts",
    body: "A work created by a generative model trained on the painter's own 40-year archive sold for a record price, reigniting fierce debates about authorship, creativity, and the legal rights of living artists.",
    author: "@auction_eye", avatar: "AE",
    likes: 203000, comments: 18900, reposts: 58000, time: "5h",
    tags: ["AI", "Art", "Auction"], trending: true,
  },
  {
    id: 28, category: "art",
    title: "Banksy Reveals Identity in Surprise Documentary — Shock Ripples Through Art World",
    body: "The anonymous street artist appeared unmasked in a 90-minute HBO film, citing reasons of personal safety and a desire to 'reclaim the narrative before someone else does.' The documentary garnered 22 million views in its first hour.",
    author: "@street_lens", avatar: "SL",
    likes: 678000, comments: 49000, reposts: 189000, time: "1h",
    tags: ["Banksy", "Art", "Identity"], trending: true,
  },
  {
    id: 29, category: "art",
    title: "The Louvre's First Augmented Reality Exhibition Draws 2M Visitors in a Week",
    body: "The exhibition layers digital animations over physical artworks, allowing visitors to see paintings in motion and explore historical context through spatial computing glasses provided at the entrance.",
    author: "@museum_dispatch", avatar: "MD",
    likes: 112000, comments: 7300, reposts: 31000, time: "9h",
    tags: ["Louvre", "AR", "Museum"], trending: false,
  },
  {
    id: 30, category: "art",
    title: "K-Pop Group SEVENTEEN Becomes First Asian Act to Headline Glastonbury",
    body: "The performance, watched by a live audience of 200,000 and streamed by 40 million globally, is being hailed as a watershed moment for Asian representation at Western music's most prestigious festivals.",
    author: "@music_atlas", avatar: "MA",
    likes: 389000, comments: 27000, reposts: 98000, time: "3h",
    tags: ["KPop", "Music", "Festival"], trending: true,
  },
];

export default RAW_POSTS;
