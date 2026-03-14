import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface ImpactCounterProps {
  end: number;
  label: string;
  suffix?: string;
  icon: React.ReactNode;
}

const ImpactCounter = ({ end, label, suffix = "", icon }: ImpactCounterProps) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, end]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 text-accent mb-3">
        {icon}
      </div>
      <div className="font-display text-4xl md:text-5xl font-bold text-foreground">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-muted-foreground text-sm mt-1 font-medium">{label}</div>
    </motion.div>
  );
};

export default ImpactCounter;
