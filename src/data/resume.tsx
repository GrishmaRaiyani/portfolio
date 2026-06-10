import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";

export const DATA = {
  name: "Grishma Raiyani",
  initials: "GR",
  // Update this if you add a custom domain (used for SEO metadata + OG images)
  url: "https://portfolio-gules-beta-37.vercel.app",
  location: "Surat, Gujarat, India",
  locationLink: "https://www.google.com/maps/place/Surat",
  description:
    "AI & Backend Engineer building agentic LLM systems, realtime voice AI, and document-intelligence platforms.",
  summary:
    "I'm an AI & Backend engineer and a [B.E. graduate in AI & Data Science](/#education). I build production [agentic LLM systems, realtime voice AI pipelines, and OCR/document-intelligence platforms](/#projects) — currently as an SDE Intern at [Vyapar](https://vyaparapp.in), where I shipped a GPT-4.1-mini fallback model that's now live in production. I work across Python and Node.js backend stacks and love delivering production-grade features on new systems with minimal ramp-up time.",
  // No photo — falls back to the "GR" initials avatar
  avatarUrl: "",
  skills: [
    { name: "Python", icon: Python },
    { name: "JavaScript", icon: undefined },
    { name: "Node.js", icon: Nodejs },
    { name: "Express.js", icon: undefined },
    { name: "FastAPI", icon: undefined },
    { name: "React", icon: ReactLight },
    { name: "MongoDB", icon: undefined },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Redis", icon: undefined },
    { name: "Docker", icon: Docker },
    { name: "AWS S3", icon: undefined },
    { name: "OpenAI", icon: Icons.openai },
    { name: "LangChain / LangGraph", icon: undefined },
    { name: "RAG", icon: undefined },
    { name: "Agentic AI", icon: undefined },
    { name: "WebSocket", icon: undefined },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "grishmaraiyani30@gmail.com",
    tel: "+91 9723890887",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/GrishmaRaiyani",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/grishmaraiyani/",
        icon: Icons.linkedin,
        navbar: true,
      },
      HackerRank: {
        name: "HackerRank",
        url: "https://www.hackerrank.com/profile/grishmaraiyani01",
        icon: Icons.hackerrank,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:grishmaraiyani30@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Vyapar (Taxone)",
      href: "https://vyaparapp.in",
      badges: [],
      location: "India",
      title: "SDE Intern (AI & Backend)",
      logoUrl: "",
      start: "Jan 2026",
      end: "Present",
      description:
        "Recommended and shipped GPT-4.1-mini as a production fallback model (now live) after benchmarking OpenAI, Mistral, and Gemini across accuracy, latency, and cost during a model-deprecation cycle. Improved Scan-PDF pipeline accuracy by 30–35% through prompt engineering, overlapping chunking, and enhanced JSON structuring, and reduced LLM token cost with PyMuPDF-based text pre-extraction. Designed LLM output-validation logic that eliminated debit/credit misclassification in the OCR pipeline, and engineered a full-stack AI conversational platform with a realtime voice assistant. Delivered contributions across Node.js, Express.js, FastAPI, Redis, Docker, and WebSocket codebases.",
    },
    {
      company: "CSRBOX (IBM SkillsBuild)",
      href: "https://csrbox.org",
      badges: [],
      location: "Ahmedabad, India",
      title: "Data Analytics Intern",
      logoUrl: "",
      start: "July 2025",
      end: "July 2025",
      description:
        "Developed and published an interactive Education Analytics Dashboard in Tableau. Analysed course profitability, revenue trends, fee structures, and regional enrollment patterns to surface actionable business insights.",
    },
  ],
  education: [
    {
      school: "Government Engineering College, Rajkot",
      href: "#",
      degree:
        "B.E. in Artificial Intelligence & Data Science · CGPA 8.33/10",
      logoUrl: "",
      start: "2022",
      end: "2026",
    },
  ],
  projects: [
    {
      title: "AI Conversational Data & Voice Intelligence Platform",
      href: "",
      dates: "2026",
      active: true,
      description:
        "An agentic AI platform enabling natural-language querying over MongoDB and AWS S3 business documents — converting user queries into dynamic aggregation pipelines via OpenAI tool-calling. Multi-step ReAct agent loops handle reasoning, tool execution, structured responses, and conversational memory with tenant isolation and schema-aware collection inspection. Includes realtime WebSocket chat with token-level streaming and a production-grade voice assistant (live mic streaming, browser VAD, Deepgram STT/TTS, interruption-safe barge-in) achieving <1.5s end-to-end voice turns via AudioWorklets and PCM16 streaming.",
      technologies: [
        "React",
        "Node.js",
        "MongoDB",
        "Redis",
        "AWS S3",
        "OpenAI",
        "Deepgram",
        "WebSocket",
        "Web Audio API",
      ],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "Movie Recommendation System",
      href: "",
      dates: "March 2025",
      active: false,
      description:
        "A content-based recommendation engine built with NLP — using CountVectorizer for text transformation and cosine similarity for ranking recommendations.",
      technologies: ["Python", "NLP", "scikit-learn", "Pandas"],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "Voice Command Interface (VoiceX)",
      href: "",
      dates: "February 2024",
      active: false,
      description:
        "System-level voice control built with speech recognition and pyttsx3 for shutdown, restart, file navigation, and web automation. Presented at the Regional Science Center, Rajkot.",
      technologies: ["Python", "SpeechRecognition", "pyttsx3"],
      links: [],
      image: "",
      video: "",
    },
  ],
} as const;
