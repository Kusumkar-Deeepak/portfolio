import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import Button from "../components/Button";
import { HiCheckCircle, HiClock } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";

const Collaboration = () => {
  const benefits = [
    "Clean, maintainable code",
    "Responsive & modern designs",
    "Performance optimized",
    "SEO friendly",
    "Regular communication",
    "Post-delivery support",
  ];

  const availability = {
    status: "available", // 'available' | 'busy' | 'unavailable'
    message: "Open for internships, full-time roles, and freelance projects",
  };

  return (
    <SectionWrapper
      id="collaboration"
      title="Let's Work Together"
      subtitle="Available for freelance opportunities and collaborations"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass rounded-3xl p-8 md:p-12"
        >
          {/* Availability Status */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className={`w-3 h-3 rounded-full ${
                availability.status === "available"
                  ? "bg-green-500"
                  : availability.status === "busy"
                  ? "bg-amber-500"
                  : "bg-red-500"
              }`}
            />
            <span className="text-primary-700 dark:text-slate-300 font-medium">
              {availability.message}
            </span>
          </div>

          {/* Pitch */}
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-primary-900 dark:text-white mb-4">
              Why Work With Me?
            </h3>
            <p className="text-primary-700 dark:text-slate-300 text-lg max-w-2xl mx-auto">
              I bring a unique blend of technical expertise, creative
              problem-solving, and a commitment to delivering exceptional
              results on time and within budget.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-3 bg-white/50 dark:bg-slate-700/50 rounded-xl p-4"
              >
                <HiCheckCircle className="text-green-500 text-xl flex-shrink-0" />
                <span className="text-primary-800 dark:text-slate-200 font-medium">
                  {benefit}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Project Types */}
          <div className="bg-accent/5 dark:bg-accent/10 rounded-2xl p-6 mb-10">
            <h4 className="font-bold text-primary-900 dark:text-slate-100 mb-4 flex items-center gap-2">
              <HiClock className="text-accent" />
              Project Types I Take On:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-primary-700 dark:text-slate-300">
              <div>• Full-stack Web Apps</div>
              <div>• AI-integrated SaaS Tools</div>
              <div>• Real-time Dashboards</div>
              <div>• Healthcare/Ed-tech Platforms</div>
              <div>• REST API Development</div>
              <div>• MERN + AI Solutions</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="#contact" size="lg">
              Start a Project
            </Button>
            <Button
              href="https://wa.me/919370387814"
              variant="secondary"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <FaWhatsapp size={20} />
              WhatsApp Me
            </Button>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default Collaboration;
