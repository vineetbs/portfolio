import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";

export const DATA = {
  name: "Vineet Bimal",
  initials: "VB",
  url: "https://vineetbs.dev",
  location: "Pune, India",

  description:
    "Software Development Engineer building full-stack applications with TypeScript, NestJS, React, and Next.js.",
  summary:
    "I'm a Software Development Engineer at StackMentalist Ventures, building backend services and full-stack features across client projects with NestJS, PostgreSQL, MongoDB, Redis, and BullMQ. I work on React frontends, React Native mobile apps, and occasionally desktop tooling — and I mentor newer engineers through pair programming and code reviews. I hold a B.Tech in Computer Science from Oriental College of Technology, RGPV. I care about writing code that's clean, performant, and maintainable.",
  avatarUrl: "",
  skillCategories: [
    {
      title: "Languages",
      skills: [
        { name: "TypeScript", color: "rgba(49, 120, 198, 0.4)" },
        { name: "JavaScript", color: "rgba(247, 223, 30, 0.35)" },
        { name: "Python", color: "rgba(55, 118, 171, 0.4)" },
        { name: "C++", color: "rgba(0, 89, 156, 0.4)" },
      ],
    },
    {
      title: "Databases",
      skills: [
        { name: "PostgreSQL", color: "rgba(51, 103, 145, 0.4)" },
        { name: "MongoDB", color: "rgba(71, 162, 72, 0.4)" },
        { name: "Redis", color: "rgba(220, 56, 45, 0.4)" },
      ],
    },
    {
      title: "Frameworks & Libraries",
      skills: [
        { name: "React", color: "rgba(97, 218, 251, 0.4)" },
        { name: "React Native", color: "rgba(97, 218, 251, 0.35)" },
        { name: "Next.js", color: "rgba(255, 255, 255, 0.3)" },
        { name: "NestJS", color: "rgba(234, 76, 137, 0.4)" },
        { name: "Express.js", color: "rgba(255, 255, 255, 0.25)" },
        { name: "FastAPI", color: "rgba(0, 150, 136, 0.4)" },
        { name: "Node.js", color: "rgba(87, 159, 67, 0.4)" },
        { name: "Tailwind CSS", color: "rgba(56, 189, 248, 0.4)" },
      ],
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git", color: "rgba(240, 80, 51, 0.4)" },
        { name: "Prisma", color: "rgba(45, 55, 72, 0.5)" },
        { name: "Zod", color: "rgba(59, 130, 246, 0.4)" },
        { name: "WebSocket", color: "rgba(139, 92, 246, 0.4)" },
        { name: "Docker", color: "rgba(36, 150, 237, 0.4)" },
        { name: "BullMQ", color: "rgba(234, 76, 137, 0.35)" },
      ],
    },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "thevineetbimal@gmail.com",
    tel: "+91 8210722821",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/vineetbs",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/vineetbsinha",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/vineetbs",
        icon: Icons.x,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:thevineetbimal@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "StackMentalist Ventures Private Limited",
      href: "https://stackmentalist.com",
      badges: [],
      location: "Pune",
      title: "Software Development Engineer",
      logoUrl: "",
      start: "Sep 2025",
      end: "Present",
      highlights: [
        "Developed backend services across multiple client projects using NestJS, PostgreSQL, MongoDB, and Redis, including CRUD APIs and BullMQ-based background job processing",
        "Architected full-stack features across multiple client projects spanning React frontends and NestJS backends, improving response times and overall application performance",
        "Redesigned the UI and implemented cloud upload functionality for a cross-platform C# desktop application",
        "Built features for a React Native mobile application as part of a client's cross-platform product suite",
        "Mentored new engineers through pair programming, code reviews, and architecture decisions",
      ],
    },
    {
      company: "Random Forest Technology LLP",
      href: "",
      badges: ["Internship"],
      location: "Bhopal",
      title: "Full Stack Developer Intern",
      logoUrl: "",
      start: "Aug 2025",
      end: "Sep 2025",
      highlights: [
        "Assisted in the design, development, and maintenance of full-stack web applications",
        "Wrote clean, efficient, and maintainable code across frontend and backend",
        "Collaborated with cross-functional teams on real-time projects to deliver scalable solutions",
        "Gained hands-on experience with code reviews, testing, and debugging under professional mentorship",
      ],
    },
  ],
  education: [
    {
      school: "Oriental College of Technology, RGPV, Bhopal",
      degree: "Bachelor of Technology in Computer",
      logoUrl: "/rgpv.png",
      start: "2022",
      end: "2026",
    },
  ],
  projects: [
    {
      title: "RecPro",
      href: "https://recpro.vineetbs.dev",
      dates: "",
      active: true,
      description:
        "Full-stack video sharing platform with Auth.js session-based authentication, ImageKit media uploads stored in PostgreSQL via Prisma, and a responsive gallery with public and private visibility. Built on Next.js 15 App Router with server actions and route groups.",
      technologies: [
        "Next.js 15",
        "TypeScript",
        "PostgreSQL",
        "Prisma",
        "Auth.js",
        "ImageKit",
        "Tailwind CSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://recpro.vineetbs.dev",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/vineetbs/recpro",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/recpro.png",
      video:
        "https://res.cloudinary.com/demovineet/video/upload/v1753111498/recprooo_tks9ct.mp4",
    },
    {
      title: "Notelinks",
      href: "https://notelink.vineetbs.dev",
      dates: "",
      active: true,
      description:
        "Second brain for saving and sharing links. JWT authentication with Express.js, RESTful APIs for Instagram, YouTube, and Twitter links in MongoDB, and a React interface with platform-based filtering, link type selection, and public sharing.",
      technologies: [
        "React",
        "TypeScript",
        "Express.js",
        "MongoDB",
        "JWT",
        "Node.js",
      ],
      links: [
        {
          type: "Website",
          href: "https://notelink.vineetbs.dev",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/vineetbs/notelinks",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/notelink.png",
      video:
        "https://res.cloudinary.com/demovineet/video/upload/v1753110910/httpsnotelinkapp.vercel.appnoteid_98t15rqoy4_mb8qmg.mp4",
    },
  ],
} as const;
