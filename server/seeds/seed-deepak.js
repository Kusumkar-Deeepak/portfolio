import mongoose from "mongoose";
import dotenv from "dotenv";
import Skill from "../models/Skill.js";
import Project from "../models/Project.js";
import Achievement from "../models/Achievement.js";

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("📡 Connected to MongoDB");

    // Clear existing data
    await Skill.deleteMany({});
    await Project.deleteMany({});
    await Achievement.deleteMany({});
    console.log("🗑️  Cleared existing data");

    // Seed Skills - Deepak's actual skills
    const skills = await Skill.insertMany([
      {
        category: "Web Development",
        items: [
          "HTML",
          "CSS",
          "JavaScript",
          //   "TypeScript",
          "React.js",
          "Node.js",
          "Express.js",
          "Next.js",
        ],
        order: 1,
      },
      {
        category: "UI/UX & Styling",
        items: [
          "Tailwind CSS",
          "Bootstrap",
          "Material-UI",
          "Framer Motion",
          "Figma",
        ],
        order: 2,
      },
      {
        category: "Routing & Tooling",
        items: [
          "React Router",
          "Vite",
          "Git",
          "GitHub",
          "Postman",
          "Visual Studio Code",
        ],
        order: 3,
      },
      {
        category: "Database & Backend",
        items: [
          "MongoDB (NoSQL)",
          "Mongoose ORM",
          "REST APIs",
          "JWT Authentication",
        ],
        order: 4,
      },
      {
        category: "AI & Data Extraction",
        items: [
          "Generative AI (OpenAI)",
          "Prompt Engineering",
          "PDF/DOCX Parsing",
          "OCR (Image-to-Text)",
        ],
        order: 5,
      },
      {
        category: "Core Competencies",
        items: [
          "Application Debugging",
          "Logical Issue Resolution",
          "Technical Communication",
          "Deadline-Driven Collaboration",
        ],
        order: 6,
      },
    ]);
    console.log(`✅ Seeded ${skills.length} skill categories`);

    // Seed Projects - Deepak's actual projects
    const projects = await Project.insertMany([
      {
        title: "SmartDoc - AI Document Intelligence Platform",
        description:
          "Built an AI-powered document assistant that extracts text from PDF, DOCX, and image files using specialized parsers and OCR. Deployed Gemini models to deliver accurate document summarization, context-aware question answering, and automatic question generation. Features InsightMirror analytics module with sentiment analysis, entity recognition, readability metrics, keyword patterns, and interactive visualizations like word clouds and charts.",
        tags: [
          "React",
          "Express",
          "MongoDB",
          "Gemini AI",
          "Auth0",
          "OCR",
          "PDF Parser",
          "Document Analysis",
        ],
        image: "/src/project_img/smartDoc.png",
        liveUrl: "https://smartdoc-ai.onrender.com/",
        githubUrl: "https://github.com/Kusumkar-Deeepak/SmartDoc-Assistant",
        featured: true,
        order: 1,
      },
      {
        title: "IncluReach - Accessibility-Focused Job Platform",
        description:
          "Launched accessibility-focused job platform that connects candidates with disabilities to inclusive employers through disability-type, severity, and accommodation-based filtering. Integrated Gemini-powered fraud detection to automatically scan job posts and identify potential scams. Enables secure job-matching workflow with application tracking and verified job offers. Developed for GDG on Campus Solution Challenge powered by Hack2Skill.",
        tags: [
          "MERN Stack",
          "Gemini AI",
          "Accessibility",
          "Job Platform",
          "Fraud Detection",
        ],
        image: "/src/project_img/IncluReach.png",
        liveUrl: "https://inclureach.onrender.com/",
        githubUrl: "https://github.com/Kusumkar-Deeepak/IncluReach",
        featured: true,
        order: 2,
      },
      {
        title: "MediConnect - Healthcare Appointment System",
        description:
          "Developed a full-stack healthcare platform enabling patients to search hospitals by specialization, book appointments with intelligent slot-management, and access detailed hospital profiles. Implemented JWT-based authentication, email-verified onboarding, and Nodemailer-powered notifications for bookings and updates. Built integrated features including AI-powered disease information and a patient-doctor query system.",
        tags: [
          "React",
          "Node.js",
          "MongoDB",
          "JWT",
          "Nodemailer",
          "Healthcare",
          "AI Integration",
        ],
        image: "/src/project_img/MediConnect.png",
        liveUrl: "https://medi-connect-35d1.onrender.com/",
        githubUrl: "https://github.com/Kusumkar-Deeepak/MediConnect-",
        featured: true,
        order: 3,
      },
      {
        title: "QuizProctor – Online Exam Platform",
        description:
          "Secure MCQ testing platform with real-time monitoring and anti-cheat features. Includes tab-switch detection, auto-submit on focus loss, admin dashboard for quiz creation, and comprehensive analytics.",
        tags: ["MERN Stack", "JWT", "React Router", "Real-time Monitoring"],
        image: "/src/project_img/QuizProctor.png",
        liveUrl: "https://quizproctor-1.onrender.com/",
        githubUrl: "https://github.com/Kusumkar-Deeepak/QuizProctor",
        featured: false,
        order: 4,
      },
      {
        title: "AI CodeSense – AI Code Reviewer",
        description:
          "AI-powered tool that reviews JavaScript code using Gemini AI and provides clean, actionable suggestions. Features syntax highlighting with Prism.js, markdown formatted output, and responsive modern UI.",
        tags: ["React", "Gemini AI", "Prism.js", "Tailwind CSS"],
        image: "/src/project_img/AI_CodeSense.png",
        liveUrl: "https://a-codesense.onrender.com/",
        githubUrl: "https://github.com/Kusumkar-Deeepak/AI_CodeSense",
        featured: false,
        order: 5,
      },
    ]);
    console.log(`✅ Seeded ${projects.length} projects`);

    // Seed Achievements - Deepak's actual achievements
    const achievements = await Achievement.insertMany([
      {
        icon: "academic",
        title: "B.E. CGPA: 8.43",
        description:
          "Computer Engineering, Marathwada Mitra Mandal College of Engineering, Pune (2024-2027)",
        date: "2024-Present",
        order: 1,
      },
      {
        icon: "academic",
        title: "Diploma: 90.17%",
        description:
          "Computer Engineering, SV Abhiyantriki Padvika Mahavidyalaya, Latur",
        date: "2021-2024",
        order: 2,
      },
      {
        icon: "star",
        title: "Career Essentials in Generative AI",
        description:
          "LinkedIn Learning - E-Learning certification on GenAI fundamentals",
        date: "2024",
        order: 3,
      },
      {
        icon: "trophy",
        title: "GDG on Campus Solution Challenge India",
        description:
          "Google Developer Groups on Campus - Built IncluReach for accessibility",
        date: "2024",
        order: 4,
      },
      {
        icon: "star",
        title: "Postman API Fundamentals Student Expert",
        description:
          "Postman certification for API development and testing expertise",
        date: "2024",
        order: 5,
      },
      {
        icon: "trophy",
        title: "5+ Full-Stack Projects",
        description:
          "Built MERN stack applications with AI integration and real-world impact",
        date: "2024-Present",
        order: 6,
      },
    ]);
    console.log(`✅ Seeded ${achievements.length} achievements`);

    console.log(
      "🎉 Database seeded successfully with Deepak's portfolio data!"
    );
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedData();
