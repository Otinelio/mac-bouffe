import { motion } from "framer-motion";

export function SauceSplash({
  color = "#F4C400",
  className = "",
  size = 320,
  delay = 0,
}: { color?: string; className?: string; size?: number; delay?: number }) {
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={`pointer-events-none select-none ${className}`}
      initial={{ y: 0 }}
      animate={{ y: [0, -8, 0, 8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <path
        fill={color}
        d="M44 92c-12-22 6-58 36-66 28-7 44 12 70 6 28-6 44 16 38 42-5 22-30 30-32 50-2 22-22 38-50 32-30-6-30 8-50-4-22-13-16-44-12-60Z"
        opacity="0.85"
      />
    </motion.svg>
  );
}

export function BurgerIcon({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M3 11c0-4 4-7 9-7s9 3 9 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M3 13h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 17c1.5 1.5 3 1 4.5 0s3 1 4.5 0 3 1 4.5 0 2 1 3.5 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M5 20h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
