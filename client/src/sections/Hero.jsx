import { motion } from "framer-motion";
import { HiArrowDown } from "react-icons/hi";
import Button from "../components/Button";

const Hero = () => {
  const floatingShapes = [
    { size: 400, delay: 0, duration: 20 },
    { size: 300, delay: 2, duration: 15 },
    { size: 200, delay: 4, duration: 25 },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
    >
      {/* Floating Background Shapes */}
      {floatingShapes.map((shape, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-gradient-to-br from-accent-light/20 to-accent/10 blur-3xl"
          style={{
            width: shape.size,
            height: shape.size,
            left: `${20 + i * 30}%`,
            top: `${10 + i * 20}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center">
          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-primary-800 dark:text-slate-200">
              👋 Hello, I'm
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-primary-900 dark:text-slate-100 mb-6"
          >
            Deepak Kusumkar
          </motion.h1>

          {/* Role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-2xl md:text-3xl lg:text-4xl font-semibold gradient-text mb-8"
          >
            MERN Stack Developer | AI-Powered Full Stack Engineer
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-lg md:text-xl text-primary-700 dark:text-slate-400 max-w-2xl mx-auto mb-12"
          >
            Building intelligent full-stack solutions with clean architecture,
            real-time features, and AI integration. Turning ideas into scalable,
            user-friendly applications.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Button href="#projects" size="lg">
              View My Work
            </Button>
            <Button href="#contact" variant="secondary" size="lg">
              Get In Touch
            </Button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="inline-block mt-20"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center gap-2 text-primary-700 dark:text-slate-400 hover:text-accent transition-colors"
            >
              <span className="text-sm font-medium">Scroll Down</span>
              <HiArrowDown size={24} />
            </motion.div>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
