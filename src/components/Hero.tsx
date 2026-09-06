import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import Magnetic from "./Magnetic";
import { profile } from "../data/portfolio";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const photoOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="px-5 pb-20 pt-28 sm:px-8 sm:pt-32 md:px-12 lg:px-16"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14"
      >
        <motion.div variants={item} style={{ y: photoY, opacity: photoOpacity }} className="relative">
          <div className="relative aspect-[661/813] w-full overflow-hidden rounded-[28px] bg-cream sm:rounded-[32px]">
            <img
              src="/photo-card.jpg"
              alt={profile.name}
              className="h-full w-full object-cover"
            />
          </div>
          <span className="absolute -bottom-4 -right-4 flex h-14 w-14 items-center justify-center rounded-full bg-lime font-mono text-[11px] font-medium text-inkdark sm:h-16 sm:w-16">
            {profile.location.split(",")[0]}
          </span>
        </motion.div>

        <motion.div style={{ y: textY, opacity: textOpacity }}>
          <motion.div
            variants={item}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            <span className="font-mono text-xs text-muted">Open to Software Developer roles</span>
          </motion.div>

          <h1 className="font-display text-[15vw] font-semibold leading-[0.92] tracking-tight sm:text-[9vw] md:text-[6.2vw]">
            <motion.span variants={item} className="block text-ink">
              Saksham
            </motion.span>
            <motion.span variants={item} className="block text-ink/25">
              Tanwar
            </motion.span>
          </h1>

          <motion.p variants={item} className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <Magnetic strength={0.25}>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-void transition-colors duration-300 hover:bg-accent-soft"
              >
                View Projects
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium text-ink transition-colors duration-300 hover:border-ink"
              >
                Contact Me
              </a>
            </Magnetic>
          </motion.div>

          <motion.div variants={item} className="mt-9 flex items-center gap-5">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-muted transition-colors hover:text-ink"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-muted transition-colors hover:text-ink"
            >
              <LinkedinIcon size={20} />
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
