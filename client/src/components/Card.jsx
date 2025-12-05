import { motion } from "framer-motion";

const Card = ({ children, className = "", delay = 0, hover = true }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -8, transition: { duration: 0.2 } } : {}}
      className={`glass rounded-2xl p-6 shadow-lg ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;
