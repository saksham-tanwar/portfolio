import { motion } from "framer-motion";
import { ArrowUpRight, Cloud, Sparkles, Terminal, Layers } from "lucide-react";
import { skillGroups } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const blockStyles = [
  { bg: "bg-accent", text: "text-void", chip: "bg-void/10 border-void/10", icon: Sparkles },
  { bg: "bg-lime", text: "text-inkdark", chip: "bg-inkdark/10 border-inkdark/10", icon: Layers },
  { bg: "bg-cream", text: "text-inkdark", chip: "bg-inkdark/8 border-inkdark/10", icon: Terminal },
  { bg: "bg-surface-2 border border-border", text: "text-ink", chip: "bg-ink/8 border-ink/10", icon: Cloud },
];

const chipContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.03 } },
};

const chipItem = {
  hidden: { opacity: 0, y: 8, scale: 0.92 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:px-12 lg:px-16">
      <SectionHeading
        index="02"
        title="Skills & Tools"
        description="The stack I reach for when going from an idea to something running in production."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map((group, i) => {
          const style = blockStyles[i % blockStyles.length];
          const fromLeft = i % 2 === 0;
          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, x: fromLeft ? -48 : 48, rotate: fromLeft ? -2 : 2 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={`group relative h-full overflow-hidden rounded-[28px] p-7 ${style.bg}`}>
                <style.icon size={26} strokeWidth={1.75} className={style.text} />
                <h3 className={`mt-5 font-display text-xl font-medium ${style.text}`}>
                  {group.title}
                </h3>

                <motion.div
                  variants={chipContainer}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-40px" }}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {group.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={chipItem}
                      whileHover={{ scale: 1.06 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className={`cursor-default rounded-full border px-3 py-1.5 font-mono text-[12px] ${style.text} ${style.chip}`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>

                <span
                  className={`absolute bottom-6 right-6 flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-300 group-hover:rotate-45 ${style.text} ${style.chip}`}
                >
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
