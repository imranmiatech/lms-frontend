import React from "react";
import { motion, HTMLMotionProps, Variants } from "framer-motion";

export type MotionDirection = "up" | "down" | "left" | "right" | "none";

interface MotionWrapperProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  direction?: MotionDirection;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
}

export default function MotionWrapper({
  children,
  direction = "up",
  delay = 0,
  duration = 0.5,
  className = "",
  once = true,
  ...props
}: MotionWrapperProps) {
  // Define animation variants based on direction
  const variants: Variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 40 : direction === "down" ? -40 : 0,
      x: direction === "left" ? 40 : direction === "right" ? -40 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration,
        delay,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.1 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
