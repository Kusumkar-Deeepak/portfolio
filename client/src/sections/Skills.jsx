import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import SkillBadge from "../components/SkillBadge";
import { fetchSkills } from "../services/api";

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadSkills = async () => {
      try {
        const data = await fetchSkills();
        setSkills(data);
      } catch (err) {
        setError(err.message);
        // Fallback data
        setSkills([
          {
            category: "Frontend",
            items: [
              "React",
              "Next.js",
              "TypeScript",
              "Tailwind CSS",
              "Framer Motion",
            ],
          },
          {
            category: "Backend",
            items: ["Node.js", "Express", "MongoDB", "PostgreSQL", "REST APIs"],
          },
          {
            category: "Tools & Others",
            items: ["Git", "Docker", "AWS", "CI/CD", "Agile"],
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadSkills();
  }, []);

  if (loading) {
    return (
      <SectionWrapper
        id="skills"
        title="Skills"
        subtitle="Technologies I work with"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass rounded-2xl p-6 animate-pulse">
              <div className="h-6 bg-primary-200 rounded w-1/3 mb-4"></div>
              <div className="space-y-2">
                {[1, 2, 3, 4].map((j) => (
                  <div key={j} className="h-8 bg-primary-100 rounded"></div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    );
  }

  return (
    <SectionWrapper
      id="skills"
      title="Skills"
      subtitle="Technologies I work with to bring ideas to life"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skills.map((skillGroup, index) => (
          <motion.div
            key={skillGroup.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass rounded-2xl p-6 hover:bg-white/60 dark:hover:bg-slate-700/60 transition-all"
          >
            <h3 className="text-xl font-bold text-primary-900 dark:text-slate-100 mb-4">
              {skillGroup.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skillGroup.items.map((skill) => (
                <SkillBadge key={skill} name={skill} />
              ))}
            </div>
          </motion.div>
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

export default Skills;
