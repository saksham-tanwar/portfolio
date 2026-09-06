import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import Magnetic from "./Magnetic";
import { profile } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const links = [
  { label: profile.email, href: `mailto:${profile.email}`, icon: Mail, external: false },
  { label: "github.com/saksham-tanwar", href: profile.socials.github, icon: GithubIcon, external: true },
  { label: "LinkedIn", href: profile.socials.linkedin, icon: LinkedinIcon, external: true },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:px-12 lg:px-16">
      <SectionHeading index="05" title="Contact" />

      <Reveal>
        <h3 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl">
          Let&apos;s build <span className="text-accent">something great.</span>
        </h3>
        <p className="mt-6 max-w-lg text-lg text-muted">
          Open to Software Developer roles where I can bring full-stack engineering and applied
          GenAI together. Reach out directly.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noreferrer" : undefined}
            className="group flex items-center gap-3 text-ink"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:scale-110 group-hover:border-accent">
              <link.icon size={16} className="text-accent-soft" />
            </span>
            <span className="font-mono text-sm">{link.label}</span>
          </a>
        ))}
      </Reveal>

      <Reveal delay={0.15} className="mt-16 flex flex-col items-start gap-4 sm:mt-20">
        <Magnetic strength={0.2}>
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-3 rounded-full bg-accent px-8 py-5 font-display text-lg font-medium text-void transition-colors duration-300 hover:bg-accent-soft sm:text-xl"
          >
            Say hello
            <ArrowUpRight
              size={22}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </Magnetic>
        <span className="font-mono text-xs text-faint">{profile.location}</span>
      </Reveal>
    </section>
  );
}
