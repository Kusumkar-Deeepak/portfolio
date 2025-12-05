import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  const socialLinks = [
    {
      icon: FaGithub,
      href: "https://github.com/Kusumkar-Deeepak",
      label: "GitHub",
    },
    {
      icon: FaLinkedin,
      href: "https://www.linkedin.com/in/deepak-kusumkar/",
      label: "LinkedIn",
    },
    { icon: FaTwitter, href: "https://twitter.com", label: "Twitter" },
    {
      icon: FaEnvelope,
      href: "mailto:deeepak.kusumkar@gmail.com",
      label: "Email",
    },
  ];

  return (
    <footer className="glass border-t border-primary-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4">
              Deepak Kusumkar
            </h3>
            <p className="text-primary-700 dark:text-slate-400">
              Building intelligent full-stack solutions with MERN stack and AI
              integration.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-primary-800 dark:text-slate-200 mb-4">
              Quick Links
            </h4>
            <div className="space-y-2">
              {["Home", "About", "Projects", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block text-primary-700 dark:text-slate-400 hover:text-accent transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-primary-800 dark:text-slate-200 mb-4">
              Connect
            </h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl glass text-primary-700 dark:text-slate-300 hover:bg-accent hover:text-white transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 dark:border-slate-700/20 mt-8 pt-8 text-center text-primary-700 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} All rights reserved. Built with ❤️
            using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
