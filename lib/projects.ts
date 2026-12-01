import { StaticImageData } from "next/image";
import Turbo1 from "@/public/images/projects/turbo1.png";
import Turbo2 from "@/public/images/projects/turbo2.png";
import Turbo3 from "@/public/images/projects/turbo3.png";
import Koly1 from "@/public/images/projects/koly1.png";
import Koly2 from "@/public/images/projects/koly2.png";
import Koly3 from "@/public/images/projects/koly3.png";
import Veilo1 from "@/public/images/projects/veilo1.png";
import Veilo2 from "@/public/images/projects/veilo2.png";
import Veilo3 from "@/public/images/projects/veilo3.png";
import Aiforge1 from "@/public/images/projects/aiforge1.png";
import Aiforge2 from "@/public/images/projects/aiforge2.png";
import Aiforge3 from "@/public/images/projects/aiforge3.png";
import Mevfury1 from "@/public/images/projects/mevfury1.png";
import Mevfury2 from "@/public/images/projects/mevfury2.png";
import Mevfury3 from "@/public/images/projects/mevfury3.png";
import Surveypulse1 from "@/public/images/projects/surveypulse1.png";
import Surveypulse2 from "@/public/images/projects/surveypulse2.png";
import Surveypulse3 from "@/public/images/projects/surveypulse3.png";
import Nitrobot1 from "@/public/images/projects/nitrobot1.jpeg";
import Areaa1 from "@/public/images/projects/areaa1.png";
import Areaa2 from "@/public/images/projects/areaa2.png";
import Areaa3 from "@/public/images/projects/areaa3.png";

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  date: string;
  projectType: string;
  client: string;
  url: string;
  image: StaticImageData;
  gallery: StaticImageData[];
  role?: string;
  contributions?: string[];
  engineering?: { heading: string; body: string }[];
  sourceLinks?: { label: string; url: string }[];
}

// Selected work leads with protocol, commerce, AI, and streaming systems.
// The first four entries also appear on the homepage.
export const projects: Project[] = [
  {
    id: "veilo",
    title: "Veilo Layer – Solana Privacy Wallet & Protocol",
    description:
      "Founding engineer building Rust/Anchor programs, backend services, private trading, and wallet features across web, iOS, Android, and Chrome.",
    longDescription:
      "Veilo Layer is a Solana privacy wallet with shielded balances, username-based transfers, and in-wallet swaps. Proofs are generated on the user's device and submitted through a relayer network; the Anchor program verifies ZK-SNARK proofs against Merkle-tree state. The product spans a web app, mobile wallets, and a Chrome extension.",
    role: "Software Engineer (contract) · Founding engineering team",
    contributions: [
      "Joined as one of five founding engineers and co-designed and implemented the Rust/Anchor programs and off-chain backend services.",
      "Worked on atomic on-chain swaps and private-position flows so users could trade memecoins and tokenized stocks directly from private balances.",
      "Built wallet features for web, React Native iOS/Android apps, and Chrome extension. The protocol processed $83K+ in total volume on chain.",
    ],
    engineering: [
      {
        heading: "The challenge: swap directly from a private balance",
        body: "The difficult part was making the swap fully atomic on-chain, without first moving funds out of the pool into a third-party wallet, executing the trade there, and re-shielding the result. The same requirement extended to private positions and trading memecoins and tokenized stocks from a user's private balance.",
      },
      {
        heading: "My work",
        body: "I built Rust/Anchor programs and backend services for shielded balances and private transfers by username. I also built atomic swaps and private positions for memecoins and tokenized stocks directly from private balances, without moving funds to a third party wallet to trade and then shielding them again. My work extended to wallet features across web, React Native mobile apps, and Chrome extension.",
      },
    ],
    technologies: [
      "Solana",
      "Rust",
      "Anchor",
      "Circom",
      "ZK Proofs",
      "TypeScript",
      "Next.js",
      "React Native",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "Chrome Extension",
    ],
    date: "2026",
    projectType: "Privacy App / Solana Protocol",
    client: "Veilo Layer",
    url: "https://www.veilo.network/",
    image: Veilo1,
    gallery: [Veilo1, Veilo2, Veilo3],
  },
  {
    id: "areaa",
    title: "AREAA – Campus Commerce & Discovery Platform",
    description:
      "A campus marketplace where I was the primary developer across the backend API, client website, and admin dashboard, with one collaborator on parts of the backend.",
    longDescription:
      "AREAA is a campus commerce and discovery platform built to help students find quality goods and services around their campus. The platform connects buyers, vendors, service providers, riders, and admins in one system. It supports vendor onboarding, product and service listings, search and filtering, order placement, payment links, delivery tasks, reviews, and dispute handling. The goal is to make campus buying, selling, service booking, and delivery more organized and accessible.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "AWS S3",
      "Paystack",
      "Google OAuth",
      "Leaflet",
      "Zustand",
      "React Query",
    ],
    date: "2026",
    projectType: "Campus Commerce Platform",
    client: "AREAA",
    url: "https://www.areaa.com.ng/",
    image: Areaa1,
    gallery: [Areaa1, Areaa2, Areaa3],
    role: "Software Engineer (contract) · Areaa Technologies · Mar 2026–Present",
    contributions: [
      "Built across all three applications: the Express/TypeScript backend, Next.js client website, and Next.js admin dashboard.",
      "Built customer and merchant cart, checkout, order, and payout interfaces, plus admin operational screens, using Next.js/React, TanStack Query, and Zustand.",
      "Worked with one other developer who contributed to parts of the backend.",
      "Integrated Paystack for buyer checkout and merchant payment and payout workflows, including payment confirmation and vendor settlement.",
    ],
    engineering: [
      {
        heading: "Three applications, one marketplace",
        body: "The platform has an Express/TypeScript API backed by MongoDB, a Next.js customer and vendor application, and a separate Next.js admin dashboard. Backend modules cover authentication, listings, orders, payments, payouts, disputes, and delivery partners.",
      },
      {
        heading: "Payment and settlement flows",
        body: "The backend verifies Paystack webhook signatures and processes payment and transfer events. Product earnings are held until delivery is confirmed; the order ID is used to prevent duplicate earning records. The repositories include authentication-route and payment-service tests.",
      },
    ],
    sourceLinks: [
      { label: "Backend API", url: "https://github.com/areaa-ng/backend-server" },
      { label: "Client website", url: "https://github.com/areaa-ng/client-web" },
      { label: "Admin dashboard", url: "https://github.com/areaa-ng/areaa-admin" },
    ],
  },
  {
    id: "turbo",
    title: "Turbo – Live Streaming Platform",
    description:
      "A creator streaming platform where I implemented the streaming functionality using LiveKit, alongside a Next.js and NestJS application.",
    longDescription:
      "Turbo is a live streaming platform designed to support creator-led broadcasts and real-time viewer interaction. It includes creator channels, live chat, category-based discovery, follower systems, subscription support, and admin management tools. The platform focuses on delivering a smooth streaming experience while giving creators the tools they need to manage and grow their audience.",
    role: "Alpha Developments · Streaming implementation",
    contributions: [
      "Implemented streaming functionality using LiveKit.",
      "Shipped Turbo as part of Alpha Developments' product portfolio, alongside my engineering leadership responsibilities.",
    ],
    engineering: [
      {
        heading: "The challenge: make streaming work",
        body: "Streaming was one of the hardest parts of building Turbo: the product needed working broadcasts alongside creator channels, live chat, and subscriptions.",
      },
      {
        heading: "The implementation",
        body: "I implemented the streaming functionality using LiveKit. The surrounding application uses Next.js for the frontend, NestJS for backend services, and PostgreSQL for application data.",
      },
    ],
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "TypeORM",
      "LiveKit",
      "WebRTC",
      "FFmpeg",
      "Stripe",
      "Google Cloud Storage",
    ],
    date: "2025",
    projectType: "Live Streaming Platform",
    client: "Turbo",
    url: "https://turbo-streaming-frontend.vercel.app/",
    image: Turbo1,
    gallery: [Turbo1, Turbo2, Turbo3],
  },
  {
    id: "surveypulse",
    title: "SurveyPulse – AI-Powered Survey Analysis Platform",
    description:
      "A Python/FastAPI and React application that analyses open-ended survey responses: summaries, sentiment, recurring themes, and pain points.",
    longDescription:
      "SurveyPulse is an AI-powered platform designed to help teams analyze open-ended survey responses faster and more effectively. The system uses large language models to process raw feedback, summarize responses, detect sentiment, extract recurring themes, and identify key pain points from user or developer feedback. It transforms unstructured survey data into organized insights, making it easier for teams to understand what users are saying, spot patterns, and make better product or research decisions.",
    technologies: [
      "React.js",
      "TypeScript",
      "FastAPI",
      "Python",
      "MongoDB",
      "OpenAI",
      "Natural Language Processing",
      "Recharts",
    ],
    date: "2026",
    projectType: "AI Survey Analysis Platform",
    client: "SurveyPulse",
    url: "https://surveypulse-frontend.onrender.com/",
    image: Surveypulse1,
    gallery: [Surveypulse1, Surveypulse2, Surveypulse3],
  },
  {
    id: "aiforge",
    title: "AiForge – AI Agent Marketplace on 0G Chain",
    description:
      "An AI agent marketplace shipped within Alpha Developments' product portfolio, built with Next.js, Node.js, and 0G infrastructure.",
    longDescription:
      "AiForge is an AI agent marketplace built on 0G Chain, a decentralized AI-focused Layer 1 ecosystem. The platform allows users to explore AI agents, view agent details, and interact with agent-powered tools in a marketplace-style experience. It was designed around the growing intersection of AI and Web3, using 0G's AI-native infrastructure as the foundation for discovering, organizing, and accessing decentralized AI agents.",
    role: "Alpha Developments · Product engineering",
    contributions: [
      "Shipped the marketplace as part of Alpha Developments' product portfolio.",
      "At Alpha Developments, I have led 5+ developers across project teams and own architecture, sprint planning, and code review across the portfolio.",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "0G Chain",
      "0G Compute",
      "0G Storage",
      "OpenAI",
      "Google Gemini",
      "ethers.js",
      "AI Agents",
    ],
    date: "2026",
    projectType: "AI Agent Marketplace",
    client: "AiForge",
    url: "https://www.aif0rge.xyz/",
    image: Aiforge1,
    gallery: [Aiforge1, Aiforge2, Aiforge3],
  },
  {
    id: "koly-market",
    title: "KOLy Market – Crypto KOL Prediction Markets",
    description:
      "A Solana-based prediction markets platform where users can forecast whether crypto influencers will hit specific profit targets using real KOL performance data.",
    longDescription:
      "KOLy Market is a prediction markets platform built around crypto influencer performance. The platform allows users to explore markets tied to KOL profit targets, choose YES or NO positions, track active trades, and view outcomes resolved through an oracle based on real KOL performance data. It also includes demo mode, wallet authentication, KOL rankings, live market activity, portfolio tracking, leaderboards, market creation, and gamified XP levels to make the experience more interactive and data-driven.",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Solana",
      "Anchor",
      "Rust",
      "Wallet Adapter",
      "NestJS",
      "PostgreSQL",
      "TypeORM",
      "Playwright",
      "Recharts",
    ],
    date: "2026",
    projectType: "Prediction Markets Platform",
    client: "KOLy Market",
    url: "https://demo.kolymarket.io/",
    image: Koly1,
    gallery: [Koly1, Koly2, Koly3],
  },
  {
    id: "mevfury",
    title: "MEVFury – Solana Telegram Trading Bot",
    description:
      "A Solana-based Telegram trading bot built for fast token trading, automated execution, deposits, take-profit/stop-loss logic, subscriptions, and fee management.",
    longDescription:
      "MEVFury is a Telegram-based Solana trading bot designed to help users execute trades and manage trading activity directly from Telegram. The bot supports wallet funding, SOL deposits, automated trading flows, take-profit and stop-loss logic, subscription access, and platform fee handling. It combines Solana transaction execution with a simple bot interface, giving traders a faster and more accessible way to interact with token markets.",
    technologies: [
      "Solana",
      "TypeScript",
      "NestJS",
      "Microservices",
      "MongoDB",
      "Redis",
      "Socket.IO",
      "Python",
      "Telegram Bot API",
      "Solana Web3.js",
      "Helius",
    ],
    date: "2025",
    projectType: "Solana Trading Bot",
    client: "MEVFury",
    url: "https://t.me/alphamevfury_bot",
    image: Mevfury1,
    gallery: [Mevfury1, Mevfury2, Mevfury3],
  },
  {
    id: "nitrobot",
    title: "NitroBot – Solana Trading & Launch Bot",
    description:
      "A Solana trading and launch bot built on Bun, with wallet-based execution against Raydium and Pump.fun, token discovery, and queue-backed automation behind a Telegram interface.",
    longDescription:
      "NitroBot is a Solana trading and launch-support bot built to simplify token market interactions for users. The platform focuses on fast wallet-based trading flows, token discovery, buy/sell execution, and automation features that support crypto communities and traders. It combines Telegram-style bot interaction with Solana transaction logic, giving users a faster way to access trading utilities without navigating complex DeFi interfaces manually.",
    technologies: [
      "Solana",
      "TypeScript",
      "Bun",
      "Telegram Bot API",
      "Solana Web3.js",
      "Raydium",
      "Pump.fun",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Socket.IO",
      "OpenAI",
    ],
    date: "2025",
    projectType: "Solana Trading Bot",
    client: "NitroBot",
    url: "https://t.me/Nitrosolanabot",
    image: Nitrobot1,
    gallery: [Nitrobot1],
  },
];

// Further Alpha Developments work, grouped rather than given case studies so
// the curated list above stays short. Rendered as a compact block on /projects.
export const alphaDevelopmentsWork: {
  category: string;
  items: { name: string; url: string }[];
}[] = [
  {
    category: "Token launchpads",
    items: [
      { name: "Raypad", url: "https://raypad.fun/" },
      { name: "Orbit", url: "https://www.orbits.fun/" },
      { name: "Jup Pad", url: "https://www.juppad.fun/" },
      { name: "Drip Stock", url: "https://dripstock.fun/" },
      { name: "Fomo Curve", url: "https://www.fomocurve.family/" },
    ],
  },
  {
    category: "Trading & wallet tools",
    items: [
      { name: "SuiStrike", url: "https://suistrike.io/" },
      { name: "Drainproof", url: "https://drainproof.vercel.app/" },
    ],
  },
  {
    category: "On-chain games",
    items: [{ name: "Coal", url: "https://www.minecoal.fun/" }],
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
