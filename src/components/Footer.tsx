import Link from "next/link";
import { ArrowUp, Github, Instagram, Linkedin } from "lucide-react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experiences", href: "#experiences" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/haikal1100000-netizen",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-haikal-budi-kusnan-7897a1375",
    icon: Linkedin,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/vernativenitch_/",
    icon: Instagram,
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 w-full overflow-hidden border-t border-white/15 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-700 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl"
      />
      <div className="container relative mx-auto grid gap-10 py-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,0.8fr)] md:py-14">
        <div className="max-w-md">
          <a href="#home" className="inline-flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-base font-bold text-indigo-700 shadow-lg">
              H
            </span>
            <span className="clash-grotesk text-xl font-semibold tracking-tight">
              Muhammad Haikal
            </span>
          </a>
          <p className="mt-4 inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-xs font-medium tracking-[0.14em] text-white/90">
            COMPUTER ENGINEERING · UNDIP
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            Exploring software development, computer networks, robotics, and
            interactive 3D web experiences.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="mb-4 font-mono text-xs font-semibold tracking-[0.16em] text-white/70">
            EXPLORE
          </h2>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
            {navigation.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-white/85 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 font-mono text-xs font-semibold tracking-[0.16em] text-white/70">
            CONNECT
          </h2>
          <ul className="space-y-3 text-sm">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-white"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container relative mx-auto flex flex-col items-center justify-between gap-4 py-5 sm:flex-row">
          <p className="text-xs text-white/80">
            © {new Date().getFullYear()} Muhammad Haikal Budi Kusnan. All rights
            reserved.
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-indigo-700"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </Link>
            ))}
            <a
              href="#home"
              aria-label="Back to top"
              className="grid h-9 w-9 place-items-center rounded-full bg-white text-indigo-700 shadow-md transition hover:-translate-y-0.5"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
