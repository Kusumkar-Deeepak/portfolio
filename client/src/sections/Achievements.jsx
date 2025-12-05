import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import Card from "../components/Card";
import { FaTrophy, FaStar, FaGraduationCap } from "react-icons/fa";
import { fetchAchievements } from "../services/api";

const Achievements = () => {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAchievements = async () => {
      try {
        const data = await fetchAchievements();
        setAchievements(data);
      } catch (err) {
        setError(err.message);
        // Fallback data
        setAchievements([
          {
            icon: "trophy",
            title: "Hackathon Winner",
            description: "First place in National Tech Hackathon 2024",
            date: "2024",
          },
          {
            icon: "star",
            title: "Open Source Contributor",
            description:
              "Contributed to 20+ open-source projects with 500+ stars",
            date: "2023-Present",
          },
          {
            icon: "academic",
            title: "AWS Certified",
            description: "AWS Solutions Architect Professional Certification",
            date: "2023",
          },
          {
            icon: "trophy",
            title: "Best Performance Award",
            description:
              "Recognized for exceptional performance and leadership",
            date: "2023",
          },
          {
            icon: "star",
            title: "Tech Speaker",
            description: "Delivered talks at 10+ tech conferences and meetups",
            date: "2022-Present",
          },
          {
            icon: "academic",
            title: "Published Author",
            description: "Published technical articles with 100k+ readers",
            date: "2022-Present",
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadAchievements();
  }, []);

  const getIcon = (iconType) => {
    const icons = {
      trophy: FaTrophy,
      star: FaStar,
      academic: FaGraduationCap,
    };
    return icons[iconType] || FaTrophy;
  };

  if (loading) {
    return (
      <SectionWrapper
        id="achievements"
        title="Achievements"
        subtitle="Milestones and recognitions"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="glass rounded-2xl p-6 animate-pulse">
              <div className="w-12 h-12 bg-primary-200 rounded-xl mb-4"></div>
              <div className="h-6 bg-primary-200 rounded w-2/3 mb-2"></div>
              <div className="h-4 bg-primary-100 rounded mb-2"></div>
              <div className="h-4 bg-primary-100 rounded w-1/3"></div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    );
  }

  return (
    <SectionWrapper
      id="achievements"
      title="Achievements"
      subtitle="Milestones and recognitions throughout my journey"
      className="bg-gradient-to-b from-transparent to-accent/5 dark:to-accent/10"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((achievement, index) => {
          const Icon = getIcon(achievement.icon);
          return (
            <Card key={achievement.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ rotate: 5, scale: 1.1 }}
                className="w-12 h-12 bg-gradient-to-br from-accent-light to-accent rounded-xl flex items-center justify-center mb-4"
              >
                <Icon className="text-white" size={24} />
              </motion.div>

              <h3 className="text-lg font-bold text-primary-900 dark:text-slate-100 mb-2">
                {achievement.title}
              </h3>

              <p className="text-sm text-primary-700 dark:text-slate-300 mb-3">
                {achievement.description}
              </p>

              <div className="text-xs text-accent font-medium">
                {achievement.date}
              </div>
            </Card>
          );
        })}
      </div>

      {error && (
        <p className="text-center text-amber-600 dark:text-amber-400 mt-8 text-sm">
          Note: Using fallback data (backend not connected)
        </p>
      )}
    </SectionWrapper>
  );
};

export default Achievements;
