import { motion } from "framer-motion";

const Button = ({
  children,
  variant = "primary",
  size = "md",
  onClick,
  href,
  className = "",
  ...props
}) => {
  const baseStyles =
    "font-medium rounded-xl transition-all duration-300 inline-flex items-center justify-center";

  const variants = {
    primary:
      "bg-gradient-to-r from-accent-dark to-accent text-white hover:shadow-lg hover:shadow-accent/30",
    secondary:
      "glass text-primary-900 dark:text-slate-100 hover:bg-white/60 dark:hover:bg-slate-700/60",
    outline:
      "border-2 border-accent text-accent hover:bg-accent hover:text-white",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  const MotionComponent = motion[href ? "a" : "button"];

  return (
    <MotionComponent
      href={href}
      onClick={onClick}
      className={classes}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {children}
    </MotionComponent>
  );
};

export default Button;
