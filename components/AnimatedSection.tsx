"use client";
import { motion } from "framer-motion";

type SectionProps = React.ComponentProps<typeof motion.section>;
type ButtonProps = React.ComponentProps<typeof motion.button>;

const AnimatedSection = (props: SectionProps) => {
  return <motion.section {...props} />;
};

const AnimatedButton = (props: ButtonProps) => {
  return <motion.button {...props} />;
};

export default AnimatedSection;
export { AnimatedButton };