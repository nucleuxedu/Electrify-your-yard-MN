import { Box } from "@mui/material";
import { motion } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1];

const MotionBox = motion.create(Box);

export default function FadeUp({
  children,
  delay = 0,
  y = 36,
  once = true,
  amount = 0.15,
  sx,
  component = "div",
  ...rest
}) {
  return (
    <MotionBox
      component={component}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      sx={sx}
      {...rest}
    >
      {children}
    </MotionBox>
  );
}

export function FadeIn({
  children,
  delay = 0,
  y = 24,
  sx,
  component = "div",
  ...rest
}) {
  return (
    <MotionBox
      component={component}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      sx={sx}
      {...rest}
    >
      {children}
    </MotionBox>
  );
}
