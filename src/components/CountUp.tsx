import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  value: string;
  className?: string;
};

export default function CountUp({ value, className }: CountUpProps) {
  const match = value.match(/^(\d+)(.*)$/);
  const numericPart = match ? match[1] : "0";
  const suffix = match ? match[2] : "";
  const target = parseInt(numericPart, 10);
  const padLength = numericPart.length;

  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState("0".padStart(padLength, "0") + suffix);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration: 1.3,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v).toString().padStart(padLength, "0") + suffix),
    });
    return controls.stop;
  }, [isInView, target, padLength, suffix]);

  return (
    <p ref={ref} className={className}>
      {display}
    </p>
  );
}
