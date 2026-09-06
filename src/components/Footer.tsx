import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:flex-row sm:px-8 sm:text-left md:px-12 lg:px-16">
        <p className="font-mono text-xs text-faint">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p className="font-mono text-xs text-faint">Built with React, TypeScript &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}
