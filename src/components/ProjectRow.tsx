import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { useRef } from "react";
import type { Project } from "../data/portfolio";

type ProjectRowProps = {
  project: Project;
  index: number;
  onOpen: () => void;
};

export default function ProjectRow({ project, index, onOpen }: ProjectRowProps) {
  const rowRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const numberY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  return (
    <motion.button
      ref={rowRef}
      onClick={onOpen}
      whileHover={{ x: 4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group flex w-full items-center justify-between gap-4 border-b border-border py-6 text-left first:border-t sm:gap-8"
    >
      <div className="flex min-w-0 items-center gap-4 sm:gap-6">
        <motion.span
          style={{ y: numberY }}
          className="hidden font-display text-4xl font-semibold text-border sm:block"
        >
          {String(index).padStart(2, "0")}
        </motion.span>
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-surface-2 transition-colors duration-300 group-hover:bg-accent sm:h-16 sm:w-16">
          <FolderGit2
            size={22}
            strokeWidth={1.75}
            className="text-muted transition-colors duration-300 group-hover:text-void"
          />
        </div>
        <div className="min-w-0">
          <div className="flex items-baseline gap-3">
            <h3 className="font-display text-lg font-medium text-ink sm:text-xl">
              {project.title}
            </h3>
            <span className="hidden font-mono text-xs text-faint sm:inline">{project.year}</span>
          </div>
          <p className="mt-1 truncate text-sm text-muted sm:text-base">{project.tagline}</p>
        </div>
      </div>

      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:text-accent-soft">
        <ArrowUpRight size={17} />
      </span>
    </motion.button>
  );
}
