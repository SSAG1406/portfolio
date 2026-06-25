// ---------------------------------------------------------------------------
// All site content lives here. Edit this file to update the site, or (if you
// configure Upstash KV per the README) update it live from /admin without
// redeploying.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Siva Sai Anirudh Gundu",
  role: "Speech AI Researcher & ECE Engineer",
  location: "Hyderabad, India",
  thesis:
    "I work on teaching machines the music underneath speech — pitch, rhythm, and emotion — so synthetic voices stop sounding synthetic.",
  email: "ssag1406@outlook.com",
  linkedin: "https://linkedin.com/in/ssag",
  github: "https://github.com/SSAG1406",
};

export const about = {
  paragraphs: [
    "I'm a B.Tech student in Electronics & Communication Engineering (minoring in AI & ML) at VNRVJIET, Hyderabad — entering my fourth year on July 6, 2026 (currently on summer break) and graduating in May 2027. My work sits at the intersection of signal processing and machine learning — the place where speech synthesis actually lives.",
    "At IIIT Hyderabad's Language Technologies Research Centre (LTRC), I work on neural text-to-speech synthesis: getting models to capture prosody — the pitch, stress, and rhythm that make a voice sound human rather than read aloud.",
    "Outside the lab, I lead membership for VNRVJIET Toastmasters, compete in hackathons, and spend a fair amount of time thinking about how things are put together — whether that's a CMOS gate, an outfit, or a sentence.",
  ],
  stats: [
    { label: "Major CGPA", value: "9.2 / 10" },
    { label: "Minor CGPA", value: "9.34 / 10" },
    { label: "Class Rank", value: "12 / 280" },
    { label: "Graduating", value: "May 2027" },
  ],
};

export const research = {
  intro:
    "My core research interest is expressive, cross-lingual speech synthesis. At LTRC, under Dr. Chiranjeevi Yarra, I'm implementing PRESENT — a prosody-aware TTS framework — alongside co-researcher Thammanaboina Ramya.",
  components: [
    "FastSpeech2 backbone with a prosody-aware discriminator",
    "HiFi-GAN vocoder conditioned on log-F0 pitch trajectories",
    "Contrastive Prosody Learning (CPL) using an InfoNCE objective",
    "Neural ODE-based F0 trajectory synthesis for continuous pitch modeling",
  ],
  metrics: [
    { label: "SNR improvement", value: "+2.95 dB", detail: "47.09 → 50.04 dB" },
    { label: "Voiced frame ratio", value: "+1.8 pts", detail: "83.5% → 85.3%" },
    { label: "Mean pitch tracking", value: "265 → 325 Hz", detail: "closer to ground truth" },
  ],
  publications: [
    {
      title: "NetBot: An LLM-Powered Network Diagnostic Agent",
      venue: "Submitted to IEEE EDIGE 2026",
      authors: "with Sudhanshu Sarugu and Viswaja Kandimalla",
    },
    {
      title: "F0-Conditioned HiFi-GAN for Prosody-Aware Vocoding",
      venue: "Submitted to ICMACC 2026",
      authors: "with Thammanaboina Ramya, advised by Dr. Chevella Anil Kumar",
    },
  ],
};

export const projects = [
  {
    name: "NetBot",
    tagline: "An LLM agent that diagnoses your network instead of making you Google the error.",
    description:
      "A ReAct-pattern diagnostic agent built on LLaMA 3 (via Ollama) and LangChain, with FAISS-backed retrieval and a Flask front end that streams reasoning live over Server-Sent Events. It calls six real diagnostic tools — ping, nslookup, traceroute, port scan, HTTP check, and ifconfig — and explains what it finds in plain language.",
    tags: ["LangChain", "LLaMA 3", "FAISS", "Flask", "SSE"],
    link: "https://github.com/SSAG1406/netbot-network-diagnostic-agent",
  },
  {
    name: "F0-Conditioned HiFi-GAN",
    tagline: "Teaching a vocoder to listen to pitch, not just mel-spectrograms.",
    description:
      "An 81-channel HiFi-GAN variant that conditions on log-F0 (extracted via pYIN) alongside the standard 80-channel mel input, aimed at more faithful prosody reproduction. Built toward a 4-page IEEE submission for ICMACC 2026, with a qualitative comparison against SiFi-GAN and uSFGAN.",
    tags: ["PyTorch", "HiFi-GAN", "Signal Processing"],
    link: null,
  },
  {
    name: "4-bit MAC Unit",
    tagline: "A multiply-accumulate unit, in silicon (well, in an FPGA).",
    description:
      "A 4-bit Multiply-Accumulate unit designed in Verilog/SystemVerilog and synthesized on a Xilinx Artix-7 (XC7A35T) FPGA — the kind of building block every accelerator eventually needs.",
    tags: ["Verilog", "SystemVerilog", "FPGA", "Digital Design"],
    link: null,
  },
  {
    name: "Prosody Analysis Toolkit",
    tagline: "Pitch and voicing analysis without fighting your CPU architecture.",
    description:
      "A librosa-free audio analysis pipeline (soundfile + numpy + scipy) built to run cleanly on Python 3.13 ARM64 — because half of research engineering is making the tools work on the machine you actually have.",
    tags: ["Python", "Signal Processing", "ARM64"],
    link: null,
  },
];

export const journey = [
  {
    when: "2023",
    title: "Started B.Tech ECE (Minor: AI & ML)",
    detail: "VNRVJIET, Hyderabad.",
  },
  {
    when: "2025",
    title: "Joined LTRC, IIIT Hyderabad",
    detail: "ML Research Intern, neural TTS synthesis, under Dr. Chiranjeevi Yarra.",
  },
  {
    when: "2026",
    title: "Two IEEE submissions",
    detail: "NetBot (EDIGE 2026) and F0-Conditioned HiFi-GAN (ICMACC 2026).",
  },
  {
    when: "2026",
    title: "HackWithInfy — shortlisted",
    detail: "Advanced to the Infosys HackWithInfy interview round.",
  },
  {
    when: "2026",
    title: "VP of Membership, VNRVJIET Toastmasters",
    detail: "Alongside serving as Hospitality Head at an international conference.",
  },
  {
    when: "Jul 2026",
    title: "Starting fourth year",
    detail: "Returning to VNRVJIET on July 6, after a summer break, to begin year four.",
  },
  {
    when: "2027",
    title: "Graduating",
    detail: "Aiming for a speech AI / ML engineering role — research-leaning, product-grounded.",
  },
];

export const skills = {
  "ML & Speech": [
    "PyTorch",
    "FastSpeech2",
    "HiFi-GAN",
    "Neural ODEs",
    "Contrastive Learning",
    "LangChain",
    "RAG",
    "FAISS",
  ],
  "Hardware & VLSI": ["Verilog", "SystemVerilog", "FPGA (Xilinx Artix-7)", "CMOS Logic Design"],
  "Languages & Tools": ["Python", "C / C++", "JavaScript", "Flask", "SQL", "Git"],
  "Currently learning": ["LangGraph", "CrewAI", "MLOps", "LLM Fine-tuning"],
};

export const leadership = [
  {
    title: "VP of Membership",
    org: "VNRVJIET Toastmasters",
    detail: "Leading member growth and onboarding for the club's public speaking community.",
  },
  {
    title: "Hospitality Head",
    org: "International Conference",
    detail: "Coordinated logistics and guest experience for visiting speakers and delegates.",
  },
  {
    title: "Competitive Programming",
    org: "CodeChef · LeetCode",
    detail: "3-Star on CodeChef, top 19% on LeetCode, 200+ problems solved.",
  },
];

// ---------------------------------------------------------------------------
// Knowledge base used by the /api/chat assistant. Keep this accurate — the
// chatbot is instructed to only answer from this text.
// ---------------------------------------------------------------------------
export const chatKnowledgeBase = `
NAME & ROLE: Siva Sai Anirudh Gundu, a B.Tech student in Electronics &
Communication Engineering (minor in AI & ML) at VNRVJIET, Hyderabad. Currently
on summer break, entering his fourth year on July 6, 2026, and graduating
May 2027. Major CGPA 9.2/10, Minor CGPA 9.34/10, class rank 12 of 280.

CURRENT WORK: ML Research Intern at IIIT Hyderabad's Language Technologies
Research Centre (LTRC), working on neural text-to-speech synthesis under
advisor Dr. Chiranjeevi Yarra, alongside co-researcher Thammanaboina Ramya.
Core research interest: expressive and cross-lingual speech synthesis. His
academic advisor at VNRVJIET (separate from the LTRC work) is Dr. Chevella
Anil Kumar.

RESEARCH: Implementing the PRESENT framework — FastSpeech2 + HiFi-GAN +
Contrastive Prosody Learning (CPL, InfoNCE loss) + Neural ODE-based F0
trajectory synthesis + a prosody-aware discriminator. Key results: SNR
improved +2.95 dB (47.09 to 50.04 dB), voiced frame ratio improved from 83.5%
to 85.3%, mean pitch tracking improved from 265.46 Hz to 325.49 Hz (closer to
ground truth).

PUBLICATIONS: Two papers submitted (not yet published/accepted) — "NetBot"
submitted to IEEE EDIGE 2026 (with Sudhanshu Sarugu and Viswaja Kandimalla),
and "F0-Conditioned HiFi-GAN" submitted to ICMACC 2026 (with Thammanaboina
Ramya, advised by Dr. Chevella Anil Kumar — a VNRVJIET minor project, distinct
from the LTRC internship). No paper has been submitted to Interspeech yet —
that is a future goal (targeting Interspeech 2027).

PROJECTS:
1. NetBot — an LLM-powered network diagnostic agent using LLaMA 3 via Ollama,
   LangChain's ReAct pattern, FAISS retrieval, and a Flask app that streams
   reasoning via Server-Sent Events. Six diagnostic tools: ping, nslookup,
   traceroute, port scan, HTTP check, ifconfig. Repo: github.com/SSAG1406/netbot-network-diagnostic-agent
2. F0-Conditioned HiFi-GAN — an 81-channel HiFi-GAN vocoder (80 mel channels +
   1 log-F0 channel via pYIN), built toward an IEEE ICMACC 2026 submission.
3. 4-bit MAC Unit — a Multiply-Accumulate unit in Verilog/SystemVerilog,
   synthesized on a Xilinx Artix-7 (XC7A35T) FPGA.
4. Prosody Analysis Toolkit — a librosa-free Python audio analysis pipeline
   (soundfile, numpy, scipy) built for ARM64 compatibility.

COMPETITIONS & HACKATHONS: Shortlisted for the Infosys HackWithInfy interview
round. Participated in Amazon HackOn 6.0. Captain of team "Targaryens"
in the Deloitte Capstone Program (cleared the aptitude round). Has explored
Samsung Solve for Tomorrow 2026 and the Samsung ennovateX AX Hackathon.

LEADERSHIP & EXTRACURRICULAR: VP of Membership at VNRVJIET Toastmasters.
Served as Hospitality Head at an international conference. Competitive
programming: 3-Star on CodeChef, top 19% on LeetCode, 200+ problems solved.

CAREER GOALS: Targeting speech AI / ML engineering roles at product companies
and research labs (e.g. Microsoft Research India, Google Research India,
Sarvam AI), primarily through an off-campus application strategy.

AVAILABILITY: Yes, Siva is actively open to internships, research
collaborations, and ML/speech-AI engineering opportunities. He is currently
on summer break, about to enter his fourth year (starting July 6, 2026) and
graduating in May 2027, so he is available for internships now (including
summer internships) and will be looking for full-time roles closer to
graduation. He is based in Hyderabad, India, and is open to
remote, hybrid, or on-site roles. He is currently applying broadly and has
recent applications/interviews with companies including Amazon, Infosys
(HackWithInfy), Deloitte, Qualcomm, NVIDIA, Sarvam AI, Walmart Global Tech,
and others. The best way to reach him about an opportunity is the contact
form on this site or directly via email.

CONTACT: Email ssag1406@outlook.com, LinkedIn linkedin.com/in/ssag, GitHub
github.com/SSAG1406. For anything not covered here, direct the visitor to use
the contact form on this site.
`;
