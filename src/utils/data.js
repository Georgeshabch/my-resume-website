import {
    Code2,
    GraduationCap,
    Briefcase,
    Rocket,
    Heart,
    Coffee,
    BookOpen,
    Zap,
    Database,
    Server,
    Mail,
    MapPin,
    Phone,
    Cloud
} from "lucide-react";

import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

import PROJECT_IMG_1 from "../assets/images/JobPortal.png";
import PROJECT_IMG_2 from "../assets/images/bpm-sevices.png";
import PROJECT_IMG_3 from "../assets/images/Koppee.png";
import PROJECT_IMG_4 from "../assets/images/Logo.png";
import PROJECT_IMG_5 from "../assets/images/portfolio.png";
import PROJECT_IMG_6 from "../assets/images/Art-Gallery.png";
import PROJECT_IMG_7 from "../assets/images/Lacoste.png";


export const SKILLS_CATEGORY = [
    {
        title: "Frontend",
        icon: Code2,
        description: "Crafting beautiful, responsive user interfaces",
        skills: [
            { name: "React", level: 95, color: "bg-blue-500" },
            { name: "JavaScript", level: 90, color: "bg-yellow-300" },
            { name: "Next.js", level: 88, color: "bg-gray-900" },
            { name: "Tailwind CSS", level: 92, color: "bg-cyan-500" },
            { name: "Framer Motion", level: 85, color: "bg-pink-500" }
        ],
    },
    {
        title: "Backend",
        icon: Server,
        description: "Building robust server-side solutions",
        skills: [
            { name: "Node.js", level: 95, color: "bg-green-500" },
            { name: "Express.js", level: 80, color: "bg-gray-700" },
            { name: "JAVA", level: 80, color: "bg-yellow-500" },
            { name: "C#", level: 70, color: "bg-pink-600" },
            { name: "REST APIs", level: 90, color: "bg-orange-500" }
        ],
    },
    {
        title: "Database",
        icon: Database,
        description: "Manging and optimizing data storage",
        skills: [
            { name: "MongoDB", level: 88, color: "bg-green-600" },
            { name: "MongoDb", level: 85, color: "bg-blue-700" },
            { name: "MySQL", level: 82, color: "bg-orange-400" },
            { name: "Redis", level: 80, color: "bg-red-500" },
            { name: "Server SQL Mangement", level: 72, color: "bg-yellow-600" }
        ],
    },
    {
        title: "DevOps",
        icon: Cloud,
        description: "Deploying and scaling applications",
        skills: [
            { name: "Docker", level: 82, color: "bg-blue-600" },
            { name: "AWS", level: 70, color: "bg-orange-600" },
            { name: "Vercel", level: 90, color: "bg-gray-900" },
            { name: "Git", level: 95, color: "bg-orange-500" },
            { name: "CI/CD", level: 72, color: "bg-purple-600" }
        ],
    },
];

export const TECH_STACK = [
    "TypeScript",
    "HTML5",
    "CSS3",
    "PHP",
    "Webpack",
    "Vite",
    "Jest",
    "WordPres",
    "Figma",
    "Adobe XD",
    "Notion",
    "Slack"
];

export const STATS = [
    { number: "50+", label: "Project Completed" },
    { number: "3+", label: "Years Experience" },
    { number: "20+", label: "Technologies" },
    { number: "100%", label: "Client Satisfaction" },
];

export const PROJECTS = [
    {
        id: 1,
        title: "JobPortal",
        description:
            "JobPortal is a full-stack web application that streamlines the job search and hiring process for candidates and employers.",
        image: PROJECT_IMG_1,
        tags: ["React", "Express.js", "REST APIs", "MongoDB"],
        liveUrl: "#",
        githubUrl: "https://github.com/Georgeshabch/JobPortal-website",
        featured: false,
        category: "Full Stack"
    },
    {
        id: 2,
        title: "bpm | Butec Porperty Managment",
        description:
            " Developed responsive and accessible BPM websites using WordPress over a two‐month period at Butec, tailored to organizational needs.",
        image: PROJECT_IMG_2,
        tags: ["Node.js", "MySQl", "WordPress", "JavaScript"],
        liveUrl: "https://www.bpm-services.com",
        githubUrl: "#",
        featured: true,
        category: "Full Stack"
    },
    {
        id: 3,
        title: "Koppee",
        description:
            "Koppee is a full-stack web application designed for a modern coffee shop experience. The app delivers a responsive and elegant interface for browsing.",
        image: PROJECT_IMG_3,
        tags: ["HTML5", "CSS3", "BootStrap", "MySQL"],
        liveUrl: "https://themewagon.github.io/Koppee/index.html",
        githubUrl: "#",
        featured: true,
        category: "Web App"
    },
    {
        id: 4,
        title: "We Sell Creativity",
        description:
            "We Sell Creativity is a visually engaging, responsive website designed to highlight creative services, digital products, or artistic portfolios.",
        image: PROJECT_IMG_4,
        tags: ["HTML5", "CSS3", "JavaScript", "Asset"],
        liveUrl: "https://sell-creativity.netlify.app/",
        githubUrl: "#",
        featured: true,
        category: "Web App"
    },
    {
        id: 5,
        title: "My Portfolio",
        description:
            "Portfolio is a high-performance, SEO-friendly web application designed to present my skills, projects, and professional background in a polished ",
        image: PROJECT_IMG_5,
        tags: ["Next.js", "TypeScript", "Node.js", "Tailwind CSS"],
        liveUrl: "https://protfolio-georges.vercel.app/",
        githubUrl: "https://github.com/Georgeshabch/portfolio-website",
        featured: true,
        category: "Full Stack"
    },
    {
        id: 6,
        title: "Art Gallery",
        description:
            "Art Gallery is a responsive front-end web project designed to showcase artwork in a clean and modern layout. ",
        image: PROJECT_IMG_6,
        tags: ["HTML5", "CSS3", "JavaScript", "Responsive"],
        liveUrl: "https://art-sell.netlify.app/",
        githubUrl: "#",
        featured: true,
        category: "Web App"
    },
    {
        id: 7,
        title: "Lacoste Shop",
        description:
            "Began learning web developement with HTML CSS and JavaScript. Built my first website real.",
        image: PROJECT_IMG_7,
        tags: ["HTML5", "CSS3", "JavaScript"],
        liveUrl: "https://lacoste-shop.netlify.app/",
        githubUrl: "#",
        featured: true,
        category: "Web App"
    }
];

export const JOURNEY_STEPS = [
    {
        year: 2020,
        title: "Computer Science Degree",
        company: "University of Technology",
        description:
            "I graduated after bachelor of Computer Science of studying. I immediately found a job as a web developer.",
        icon: GraduationCap,
        color: "bg-blue-500"
    },
    {
        year: 2023,
        title: "First Internship",
        company: "Butec",
        description:
            "I worked as a front-end developer during Interships for 5 months. I also upskilled to the full stack.",
        icon: Briefcase,
        color: "bg-green-500"
    },
    {
        year: 2024,
        title: "Full-Stack Developement",
        company: "Remote",
        description:
            "I work from home and focused on learning Full-stack developement. My stack includes React, Next.js, TypeScript, Tailwind, Prisma and MongoDB. I'm open to full-time opportunities.",
        icon: Code2,
        color: "bg-purple-500"
    },
    {
        year: 2024,
        title: "Web Developement",
        company: "DevLoopMint",
        description:
            "I completed a six-month web development program at DevLoopMint, where I strengthened my skills through hands-on projects and practical experience.",
        icon: Zap,
        color: "bg-cyan-500"
    },
    {
        year: 2025,
        title: "Full Stack Developer",
        company: "Murex",
        description:
            "Currently building innovative solution and exploring new technology like AI integration and advacned animayions",
        icon: Rocket,
        color: "bg-green-500"
    }
];

export const PASSIONS = [
    {
        icon: Heart,
        title: "User Experience",
        description: "Crafting intuitive interfaces that users love"
    },
    {
        icon: Coffee,
        title: "Problem Solving",
        description: "Turning complex challenges into elegant solutions"
    },
    {
        icon: BookOpen,
        title: "Continuous Learning",
        description: "Always exploring new technologies and best practices"
    },
];

export const SOCIAL_LINKS = [
    {
        name: "GitHub",
        icon: FiGithub,
        url: "https://github.com/Georgeshabch",
        color: "hover:text-gray-600",
        bgColor: "hover:bg-gray-800/10"
    },
    {
        name: "LinkedIn",
        icon: FiLinkedin,
        url: "https://www.linkedin.com/in/georges-habchi-6a541821b",
        color: "hover:text-blue-400",
        bgColor: "hover:bg-blue-500/10"
    },
    {
        name: "Twitter",
        icon: FiTwitter,
        url: "https://x.com/GeorgesHab95010",
        color: "hover:text-sky-400",
        bgColor: "hover:bg-sky-500/10"
    },
    {
        name: "Email",
        icon: Mail,
        url: "mailto:georges.habchi2000@gmail.com",
        color: "hover:text-green-400",
        bgColor: "hover:bg-green-500/10"
    }
];

export const CONTACT_INFO = [
    {
        icon: MapPin,
        label: "Location",
        value: "Beirut Lebanon"
    },
    {
        icon: Mail,
        label: "Mail",
        value: "georges.habchi2000@gmail.com"
    },
    {
        icon: Phone,
        label: "Phone",
        value: "+961 70 09 35 29"
    }
];



