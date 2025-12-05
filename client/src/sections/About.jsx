import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import Card from "../components/Card";

const About = () => {
  const timeline = [
    {
      year: "2024 - 2027",
      title: "B.E. in Computer Engineering",
      company: "Marathwada Mitra Mandal College, Pune",
      description:
        "Currently pursuing degree with CGPA 8.43, focusing on MERN stack and AI integration",
    },
    // {
    //   year: "2021 - 2024",
    //   title: "Diploma in Computer Engineering",
    //   company: "SV Abhiyantriki Padvika Mahavidyalaya, Latur",
    //   description:
    //     "Graduated with 90.17%, built foundation in programming and web development",
    // },
    {
      year: "2025 - Present",
      title: "Open for Opportunities",
      company: "Internships & Full-time Roles",
      description:
        "Actively seeking internships and full-time positions in MERN stack development",
    },
  ];

  return (
    <SectionWrapper
      id="about"
      title="About Me"
      subtitle="Passionate developer with a focus on creating impactful solutions"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Card hover={false}>
            <h3 className="text-2xl font-bold text-primary-900 dark:text-slate-100 mb-4">
              Hi, I'm Deepak Kusumkar
            </h3>
            <div className="space-y-4 text-primary-700 dark:text-slate-300 leading-relaxed">
              <p>
                I'm a Computer Engineering student passionate about building
                full-stack applications with clean architecture, real-time
                features, and AI integration. I love solving real-world problems
                through code and turning ideas into functional, user-friendly
                products.
              </p>
              <p>
                My journey in software development has been focused on the MERN
                stack, with hands-on experience in React, Node.js, Express, and
                MongoDB. I've built multiple projects involving AI integration,
                accessibility features, and secure authentication workflows that
                demonstrate my ability to create end-to-end solutions.
              </p>
              <p>
                I enjoy exploring AI models like Gemini and OpenAI, implementing
                document parsing with OCR, and designing intuitive user
                interfaces with Tailwind CSS and Framer Motion. Currently
                pursuing my B.E. degree while actively seeking opportunities to
                contribute to innovative teams and build impactful technology.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">5+</div>
                <div className="text-sm text-primary-600 dark:text-slate-400 mt-1">
                  Projects
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">8.43</div>
                <div className="text-sm text-primary-600 dark:text-slate-400 mt-1">
                  CGPA
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">2027</div>
                <div className="text-sm text-primary-600 dark:text-slate-400 mt-1">
                  Graduation
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <h3 className="text-2xl font-bold text-primary-900 dark:text-slate-100 mb-6">
            Education & Journey
          </h3>
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 pb-8 border-l-2 border-accent-light/30 last:pb-0"
            >
              <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-white dark:border-slate-800 shadow-lg" />
              <div className="glass rounded-xl p-4 hover:bg-white/60 dark:hover:bg-slate-700/60 transition-all">
                <div className="text-sm font-medium text-accent mb-1">
                  {item.year}
                </div>
                <h4 className="font-bold text-primary-900 dark:text-slate-100 text-lg">
                  {item.title}
                </h4>
                <div className="text-sm text-primary-700 dark:text-slate-400 mb-2">
                  {item.company}
                </div>
                <p className="text-sm text-primary-700 dark:text-slate-300">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default About;
