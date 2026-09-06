import CountUp from "./CountUp";
import { stats } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:px-12 lg:px-16">
      <SectionHeading index="01" title="About Me" />

      <div className="grid gap-14 md:grid-cols-3">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08}>
            <CountUp
              value={stat.value}
              className="font-display text-6xl font-semibold text-ink sm:text-7xl"
            />
            <p className="mt-2 max-w-[16rem] text-sm text-muted">{stat.label}</p>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.15} className="mt-16 max-w-3xl border-t border-border pt-10">
        <p className="text-lg leading-relaxed text-muted sm:text-xl">
          I&apos;m an MCA graduate from New Delhi who builds at the intersection of{" "}
          <span className="text-ink">full-stack development</span> and{" "}
          <span className="text-ink">applied GenAI</span>. My work spans designing agentic
          workflows, RAG pipelines, and production-style APIs across self-directed projects all backed by solid MERN stack fundamentals and hands-on experience with Amazon Web
          Services. Currently open to Software Developer roles.
        </p>
      </Reveal>
    </section>
  );
}
