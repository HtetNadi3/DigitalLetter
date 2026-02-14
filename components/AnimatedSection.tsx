"use client";
import React from "react";
import { motion } from "framer-motion";

type SectionProps = React.ComponentProps<typeof motion.section>;
type ButtonProps = React.ComponentProps<typeof motion.button>;

export function AnimatedSection(props: SectionProps) {
  return <motion.section {...props} />;
}

export function AnimatedButton(props: ButtonProps) {
  return <motion.button {...props} />;
}

export default AnimatedSection;
