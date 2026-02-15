"use client";
import { motion } from "framer-motion";

type ButtonProps = React.ComponentProps<typeof motion.button>;

const AnimatedButton = (props: ButtonProps) => {
  return <motion.button {...props} />;
};

export default AnimatedButton;
