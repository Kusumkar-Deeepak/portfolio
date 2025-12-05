import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import Card from "../components/Card";
import { HiExternalLink, HiCode } from "react-icons/hi";
import { fetchProjects } from "../services/api";

// Import project images
import smartDocImg from "../project_img/smartDoc.png";
import incluReachImg from "../project_img/IncluReach.png";
import mediConnectImg from "../project_img/MediConnect.png";
import quizProctorImg from "../project_img/QuizProctor.png";
import aiCodeSenseImg from "../project_img/AI_CodeSense.png";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await fetchProjects();
        setProjects(data);
      } catch (err) {
        setError(err.message);
        // Fallback data with real project images
        setProjects([
          {
            title: "SmartDoc - AI Document Intelligence Platform",
            description:
              "Built an AI-powered document assistant that extracts text from PDF, DOCX, and image files using specialized parsers and OCR. Features InsightMirror analytics module with sentiment analysis and visualizations.",
            tags: ["React", "Express", "MongoDB", "Gemini AI", "OCR"],
            image: smartDocImg,
            liveUrl: "https://github.com/Kusumkar-Deeepak/SmartDoc",
            githubUrl: "https://github.com/Kusumkar-Deeepak/SmartDoc",
          },
          {
            title: "IncluReach - Accessibility-Focused Job Platform",
            description:
              "Launched accessibility-focused job platform that connects candidates with disabilities to inclusive employers. Integrated Gemini-powered fraud detection to automatically scan job posts.",
            tags: ["MERN Stack", "Gemini AI", "Accessibility"],
            image: incluReachImg,
            liveUrl: "https://github.com/Kusumkar-Deeepak/IncluReach",
            githubUrl: "https://github.com/Kusumkar-Deeepak/IncluReach",
          },
          {
            title: "MediConnect - Healthcare Appointment System",
            description:
              "Developed a full-stack healthcare platform enabling patients to search hospitals, book appointments with intelligent slot-management, and access detailed hospital profiles.",
            tags: ["React", "Node.js", "MongoDB", "JWT", "Nodemailer"],
            image: mediConnectImg,
            liveUrl: "https://github.com/Kusumkar-Deeepak/MediConnect",
            githubUrl: "https://github.com/Kusumkar-Deeepak/MediConnect",
          },
          {
            title: "QuizProctor - Online Exam Platform",
            description:
              "Secure MCQ testing platform with real-time monitoring and anti-cheat features. Includes tab-switch detection, auto-submit on focus loss, and comprehensive analytics.",
            tags: ["MERN Stack", "JWT", "Real-time Monitoring"],
            image: quizProctorImg,
            liveUrl: "https://quizproctor-1.onrender.com/",
            githubUrl: "https://github.com/Kusumkar-Deeepak/QuizProctor",
          },
          {
            title: "AI CodeSense - AI Code Reviewer",
            description:
              "AI-powered tool that reviews JavaScript code using Gemini AI and provides clean, actionable suggestions. Features syntax highlighting with Prism.js and responsive modern UI.",
            tags: ["React", "Gemini AI", "Prism.js", "Tailwind CSS"],
            image: aiCodeSenseImg,
            liveUrl: "https://a-codesense.onrender.com/",
            githubUrl: "https://github.com/Kusumkar-Deeepak/AI_CodeSense",
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  if (loading) {
    return (
      <SectionWrapper
        id="projects"
        title="Projects"
        subtitle="Some of my recent work"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="glass rounded-2xl overflow-hidden animate-pulse"
            >
              <div className="h-48 bg-primary-200"></div>
              <div className="p-6 space-y-3">
                <div className="h-6 bg-primary-200 rounded w-2/3"></div>
                <div className="h-4 bg-primary-100 rounded"></div>
                <div className="h-4 bg-primary-100 rounded w-5/6"></div>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    );
  }

  return (
    <SectionWrapper
      id="projects"
      title="Projects"
      subtitle="A selection of my recent work and side projects"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <Card key={project.title} delay={index * 0.1}>
            <div className="overflow-hidden rounded-xl mb-4">
              <motion.img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
            </div>

            <h3 className="text-xl font-bold text-primary-900 dark:text-slate-100 mb-2">
              {project.title}
            </h3>

            <p className="text-primary-700 dark:text-slate-300 text-sm mb-4 line-clamp-3">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-accent/10 dark:bg-accent/20 text-accent dark:text-accent-light text-xs rounded-lg font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-3">
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-dark transition-colors"
                whileHover={{ x: 5 }}
              >
                <HiExternalLink size={18} />
                Live Demo
              </motion.a>
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-dark transition-colors"
                whileHover={{ x: 5 }}
              >
                <HiCode size={18} />
                Source Code
              </motion.a>
            </div>
          </Card>
        ))}
      </div>

      {error && (
        <p className="text-center text-amber-600 dark:text-amber-400 mt-8 text-sm">
          Note: Using fallback data (backend not connected)
        </p>
      )}
    </SectionWrapper>
  );
};

export default Projects;
