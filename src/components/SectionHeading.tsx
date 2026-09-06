import { motion } from "framer-motion";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  index: string;
  title: string;
  description?: string;
};

export default function SectionHeading({ index, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mb-14">
      <div className="flex items-center gap-3 text-accent-soft">
        <span className="font-mono text-sm">{index}</span>
        <motion.span
          initial={{ width: 0 }}
          whileInView={{ width: 40 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="h-px bg-accent/60"
        />
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-faint">Section</span>
      </div>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-muted">{description}</p>
      )}
    </Reveal>
  );
}
