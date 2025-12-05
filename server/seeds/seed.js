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

    // Seed Skills
    const skills = await Skill.insertMany([
      {
        category: "Frontend",
        items: [
          "React",
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Framer Motion",
          "Redux",
          "Vue.js",
        ],
        order: 1,
      },
      {
        category: "Backend",
        items: [
          "Node.js",
          "Express",
          "MongoDB",
          "PostgreSQL",
          "REST APIs",
          "GraphQL",
          "Python",
        ],
        order: 2,
      },
      {
        category: "Tools & DevOps",
        items: ["Git", "Docker", "AWS", "CI/CD", "Jest", "Linux", "Nginx"],
        order: 3,
      },
      {
        category: "Mobile",
        items: ["React Native", "Flutter", "iOS", "Android"],
        order: 4,
      },
    ]);
    console.log(`✅ Seeded ${skills.length} skill categories`);

    // Seed Projects
    const projects = await Project.insertMany([
      {
        title: "E-Commerce Platform",
        description:
          "A full-featured online shopping platform with payment integration, admin dashboard, real-time inventory management, and customer analytics. Built with modern tech stack for optimal performance.",
        tags: ["React", "Node.js", "MongoDB", "Stripe", "Redis"],
        image:
          "https://via.placeholder.com/600x400/8b5cf6/ffffff?text=E-Commerce",
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        featured: true,
        order: 1,
      },
      {
        title: "Task Management App",
        description:
          "Collaborative task management tool with real-time updates, team collaboration features, analytics dashboard, and integrations with popular tools like Slack and Google Calendar.",
        tags: ["Next.js", "TypeScript", "PostgreSQL", "Socket.io", "Prisma"],
        image:
          "https://via.placeholder.com/600x400/a78bfa/ffffff?text=Task+Manager",
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        featured: true,
        order: 2,
      },
      {
        title: "Portfolio CMS",
        description:
          "Content management system specifically designed for developers to showcase their work with dynamic content, analytics, SEO optimization, and easy customization.",
        tags: ["React", "Express", "MongoDB", "Tailwind"],
        image:
          "https://via.placeholder.com/600x400/7c3aed/ffffff?text=Portfolio+CMS",
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        featured: false,
        order: 3,
      },
      {
        title: "Social Media Dashboard",
        description:
          "Analytics and management dashboard for multiple social media platforms. Track engagement, schedule posts, and analyze audience demographics.",
        tags: ["Vue.js", "Laravel", "MySQL", "Chart.js"],
        image:
          "https://via.placeholder.com/600x400/6d28d9/ffffff?text=Social+Dashboard",
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        featured: false,
        order: 4,
      },
      {
        title: "Fitness Tracking App",
        description:
          "Mobile-first fitness tracking application with workout plans, nutrition tracking, progress photos, and community challenges.",
        tags: ["React Native", "Firebase", "Node.js", "TensorFlow"],
        image:
          "https://via.placeholder.com/600x400/5b21b6/ffffff?text=Fitness+App",
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        featured: false,
        order: 5,
      },
      {
        title: "Real Estate Platform",
        description:
          "Property listing and management platform with virtual tours, mortgage calculators, and AI-powered property recommendations.",
        tags: ["Next.js", "Python", "PostgreSQL", "AWS"],
        image:
          "https://via.placeholder.com/600x400/4c1d95/ffffff?text=Real+Estate",
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        featured: false,
        order: 6,
      },
    ]);
    console.log(`✅ Seeded ${projects.length} projects`);

    // Seed Achievements
    const achievements = await Achievement.insertMany([
      {
        icon: "trophy",
        title: "Hackathon Winner",
        description:
          "First place in National Tech Hackathon 2024 - Built AI-powered solution",
        date: "2024",
        order: 1,
      },
      {
        icon: "star",
        title: "Open Source Contributor",
        description:
          "Contributed to 20+ open-source projects with 500+ combined stars",
        date: "2023-Present",
        order: 2,
      },
      {
        icon: "academic",
        title: "AWS Certified",
        description: "AWS Solutions Architect Professional Certification",
        date: "2023",
        order: 3,
      },
      {
        icon: "trophy",
        title: "Best Performance Award",
        description:
          "Recognized for exceptional performance and leadership at Tech Corp",
        date: "2023",
        order: 4,
      },
      {
        icon: "star",
        title: "Tech Speaker",
        description:
          "Delivered talks at 10+ tech conferences and meetups on modern web development",
        date: "2022-Present",
        order: 5,
      },
      {
        icon: "academic",
        title: "Published Author",
        description:
          "Published 50+ technical articles with 100k+ readers on dev.to and Medium",
        date: "2022-Present",
        order: 6,
      },
    ]);
    console.log(`✅ Seeded ${achievements.length} achievements`);

    console.log("🎉 Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedData();
