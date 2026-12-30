// All site content lives here. Edit this file to update the portfolio.
import alifkids from "./assets/alifkids.webp";
import tg from "./assets/tg.webp";
import akodah from "./assets/akodah.webp";
import worktrack from "./assets/worktrack.webp";
import borrowbe from "./assets/borrowbe.webp";
import emporia from "./assets/emporia.webp";
import frissko from "./assets/frissko.webp";
import brightmindly from "./assets/brightmindly.webp";
import beastzone from "./assets/beastzone.webp";
import blockchain from "./assets/blockchain.webp";
import fintech from "./assets/fintech.webp";
import olx from "./assets/olx.webp";

export const profile = {
  first: "Mohammad",
  last: "Raza",
  name: "Mohammad Raza",
  role: "Full Stack Developer",
  city: "Karachi",
  country: "Pakistan",
  coords: "N 24.8607° / E 67.0011°",
  lat: 24.8607,
  lon: 67.0011,
  timeZone: "Asia/Karachi",
  zoneLabel: "PKT",
  email: "mohammadrazaarain10@gmail.com",
  whatsapp: "https://wa.me/923068565775",
  linkedin: "https://www.linkedin.com/in/mohammad-raza-2210b9243",
  github: "https://github.com/mohammadraza123",
  resume: `${process.env.PUBLIC_URL}/Raza_Resume.pdf`
};

export const hero = {
  lede: "Full stack developer building fast, reliable",
  rotating: [
    "web apps",
    "SaaS platforms",
    "business websites",
    "admin panels",
    "real-time tools"
  ],
  aside:
    "I build complete products from database and API design to polished React interfaces. Experienced with MERN, Next.js, NestJS and modern full-stack tools."
};

export const statement = {
  text: "Good software should feel simple, even when a lot is happening behind it. Whether it's a website that brings in customers or a system your whole team runs on, my job is to make it",
  emphasis: "just work."
};

// Shown on the 3D ring (desktop) and as a list (mobile). Cover images are 16:10.
export const projects = [
  {
    title: "Alif Kids",
    type: "Web app · Education",
    date: "Digital Bee Studio",
    image: alifkids,
    alt: "Alif Kids home page: Where Stories Come to Life, with illustrated children reading.",
    url: "https://www.alifkids.app",
    desc: "A children's digital library of Islamic stories, audiobooks and animated lessons. I built backend APIs and the responsive interface.",
    specs: [
      ["Role", "Full stack"],
      ["Focus", "Kids' learning"],
      ["Backend", "NestJS"],
      ["Frontend", "React"]
    ]
  },
  {
    title: "TG Luxury Stay",
    type: "Website · Hospitality",
    date: "Client website",
    image: tg,
    alt: "TG Luxury Stay home page: Slice of Paradise in Cyprus, over a garden terrace.",
    url: "https://tgluxurystay.com/",
    desc: "A website for a luxury resort and residence in Cyprus, presenting its villas, spa and wellness facilities with a clear path to booking.",
    specs: [
      ["Industry", "Travel & stays"],
      ["Focus", "Villas & booking"],
      ["Frontend", "Next.js, React"],
      ["Layout", "Fully responsive"]
    ]
  },
  {
    title: "Akodah",
    type: "Website · Software agency",
    date: "Systematic One",
    image: akodah,
    alt: "Akodah home page: Building Smarter Software, beside a phone mockup.",
    url: "https://akodah.com/",
    desc: "An agency website built to be found: statically generated blog pages, clean metadata and search-friendly structure in Next.js.",
    specs: [
      ["Industry", "IT services"],
      ["Focus", "SEO & speed"],
      ["Frontend", "Next.js"],
      ["Rendering", "Static (SSG)"]
    ]
  },
  {
    title: "Work Track",
    type: "PWA · HR tool",
    date: "Feb — Mar 2026",
    image: worktrack,
    alt: "Work Track logo: city buildings inside a navy hexagon.",
    url: "https://work-track-frontend-topaz.vercel.app",
    desc: "Employee check-in and check-out by location, with automated monthly email reports, HR Excel sheets and a leave portal with approvals.",
    specs: [
      ["Industry", "HR & attendance"],
      ["Focus", "Automated reports"],
      ["Stack", "React, Node.js"],
      ["Platform", "Installable PWA"]
    ]
  }
];

// `url` is left out where the live site is currently offline.
// Add it back (url: "https://...") once the site is up again.
export const archive = [
  { title: "BorrowBe", type: "Rental marketplace", stack: "Next.js · Node · MongoDB", image: borrowbe },
  { title: "Crystal Emporia", type: "Online store", stack: "MERN · Redux", image: emporia },
  { title: "Frissko", type: "3D drinks brand site", stack: "React · Three.js · GSAP", image: frissko },
  { title: "Beast Zone", type: "Gym website", stack: "Next.js · GSAP", image: beastzone },
  { title: "Fintech", type: "Brand website", stack: "Next.js · GSAP", image: fintech },
  { title: "OLX Clone", type: "Marketplace", stack: "React · Firebase · Redux", image: olx, url: "https://olx-ecommerce.vercel.app/" },
];

export const steps = [
  {
    title: "Understand & plan",
    text: "We talk through your goals, your users and what the software has to do. You get a clear scope before any code is written.",
    tags: ["Scope", "System design", "Data model"]
  },
  {
    title: "Build & review",
    text: "I build the backend and the interface together, and you review working software along the way instead of waiting for the end.",
    tags: ["APIs", "Web UI", "Payments"]
  },
  {
    title: "Launch & support",
    text: "I deploy it, check speed and search basics, and stay on to fix and improve things once real people are using it.",
    tags: ["Docker", "SEO", "Iteration"]
  }
];

export const about = {
  lead: "I build complete, scalable web products from the database to the interface, and care about",
  emphasis: "how people actually use them.",
  facts: [
    ["Experience", "2+ years"],
    ["Base", "Karachi"],
    ["Freelance", "Available"]
  ],
  text: "Full stack Developer with 2+ years of experience building modern, scalable applications using MongoDB, Express.js, React.js and Node.js. Skilled in JavaScript, TypeScript, Next.js, NestJS, Tailwind CSS, Redux and RESTful API design.",
  log: [
    {
      time: "Mar 2025 — Present",
      role: "MERN Stack Developer",
      text: "Building a School Portal Management System with role-based workflows, REST APIs and interactive dashboards.",
      org: "Digital Bee Studio"
    },
    {
      time: "May 2024 — Feb 2025",
      role: "MERN Stack Developer",
      text: "Individually developed complete client-facing React interfaces and supporting full-stack backend logic.",
      org: "Rayon Studios"
    },
    {
      time: "Jan 2024 — Mar 2024",
      role: "Software Engineering Intern",
      text: "Worked on JavaScript, React and Node.js projects across frontend and backend fundamentals.",
      org: "IT Panda"
    }
  ],
  education: {
    time: "Undergraduate",
    role: "B.S. Software Engineering",
    text: "ILMA University (Formerly IBT).",
    org: "ILMA University"
  }
};

export const kit = [
  ["◆", "React", "Interfaces"],
  ["◆", "Next.js", "Websites & SEO"],
  ["◆", "TypeScript", "Safer code"],
  ["◆", "Tailwind CSS", "Styling"],
  ["▲", "NestJS", "Backend"],
  ["▲", "Node & Express", "APIs"],
  ["▲", "Socket.IO", "Real-time"],
  ["▲", "Redis & BullMQ", "Queues"],
  ["●", "PostgreSQL", "Database"],
  ["●", "MongoDB", "Database"],
  ["●", "Stripe & PayPal", "Payments"],
  ["●", "Docker", "Deployment"]
];
