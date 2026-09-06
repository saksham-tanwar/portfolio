import { motion, useScroll, useSpring } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { useRef } from "react";
import { certifications, education } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  const timelineRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.85", "end 0.6"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 260, damping: 40 });

  return (
    <section id="experience" className="border-y border-border bg-surface/40">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:px-12 lg:px-16">
        <SectionHeading
          index="04"
          title="Experience & Education"
          description="My formal background and the coursework backing the tools I use day to day."
        />

        <div className="grid gap-16 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h3 className="mb-8 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-faint">
              <GraduationCap size={14} className="text-accent-soft" />
              Education
            </h3>
            <ol ref={timelineRef} className="relative space-y-10 pl-8">
              <div aria-hidden className="absolute inset-y-0 left-0 w-px bg-border" />
              <motion.div
                aria-hidden
                style={{ scaleY: lineScale }}
                className="absolute inset-y-0 left-0 w-px origin-top bg-accent"
              />
              {education.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.1}>
                  <li className="relative">
                    <span
                      className={`absolute -left-[38px] top-1 h-3 w-3 rounded-full border-2 border-accent ${
                        i === 0 ? "animate-pulse-ring bg-accent" : "bg-bg"
                      }`}
                    />
                    <span className="font-mono text-xs text-accent-soft">{item.period}</span>
                    <h4 className="mt-1.5 font-display text-lg font-medium text-ink">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm text-muted">{item.place}</p>
                    <p className="mt-1 font-mono text-xs text-faint">{item.detail}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="mb-8 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-faint">
              <Award size={14} className="text-accent-soft" />
              Certifications
            </h3>
            <ul className="space-y-4">
              {certifications.map((cert, i) => (
                <Reveal key={cert} delay={i * 0.08}>
                  <li className="rounded-xl border border-border bg-bg px-5 py-4 text-sm leading-relaxed text-muted transition-colors hover:border-border-hover">
                    {cert}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
