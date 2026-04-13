"use client";

import { motion, type MotionProps } from "framer-motion";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Props = MotionProps &
  Omit<ComponentPropsWithoutRef<"section">, keyof MotionProps> & {
  children: ReactNode;
  className?: string;
};

export default function SectionWrapper({ children, className, ...props }: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={className}
      {...props}
    >
      {children}
    </motion.section>
  );
}

