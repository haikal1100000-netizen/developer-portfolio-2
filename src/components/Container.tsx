import Head from "next/head";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn, scrollTo } from "@/lib/utils";
import { useState, useEffect } from "react";
import Footer from "@/components/Footer";
import { useRouter } from "next/router";
import Preloader from "@/components/Preloader";
import styles from "@/styles/Container.module.css";
import { Moon, Sun } from "lucide-react";

type IconProps = {
  ["data-hide"]: boolean;
};

type ContainerProps = {
  children: React.ReactNode;
  title?: string;
  description?: string;
  className?: string;
};

type NavProps = {
  text: string;
  href: string;
  i: number;
  className?: string;
};

const variants = {
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
    },
  }),
  hidden: { opacity: 0, y: -6 },
};

const navLinks = [
  { href: "#about", text: "About" },
  { href: "#projects", text: "Projects" },
  { href: "#experiences", text: "Experiences" },
  { href: "#services", text: "Services" },
];

function handleClick(e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) {
  const href = e.currentTarget.getAttribute("href");

  if (href && href.startsWith("#")) {
    e.preventDefault();
    const section = document.querySelector(href);
    scrollTo(section);
  }
}

function NavItem(props: NavProps) {
  return (
    <motion.li
      className={props.className}
      variants={variants}
      custom={props.i}
      initial="hidden"
      animate="visible"
      exit="hidden"
    >
      <a href={props.href} onClick={handleClick} className="nav-link">
        {props.text}
      </a>
    </motion.li>
  );
}

export default function Container(props: ContainerProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [theme, setTheme] = useState<"dark" | "light">("light");

  const { children, ...customMeta } = props;
  const router = useRouter();
  const meta = {
    title: "Muhammad Haikal Budi Kusnan",
    description: `Computer Engineering Student, Software Developer & 3D Web Enthusiast.`,
    image: "/assets/logo.webp",
    type: "website",
    ...customMeta,
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    const initialTheme = savedTheme === "dark" ? "dark" : "light";
    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
      document.body.style.cursor = "default";
      window.scrollTo(0, 0);
    }, 1300);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <Head>
        <title>{meta.title}</title>
        <meta name="robots" content="follow, index" />
        <meta
          name="theme-color"
          content={theme === "dark" ? "#090a15" : "#f5f7ff"}
        />
        <meta content={meta.description} name="description" />
        <meta
          property="og:url"
          content={`https://www.wendoj.codes${router.asPath}`}
        />
        <link
          rel="canonical"
          href={`https://www.wendoj.codes${router.asPath}`}
        />
        <meta property="og:type" content={meta.type} />
        <meta property="og:site_name" content="Muhammad Haikal Budi Kusnan" />
        <meta property="og:description" content={meta.description} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:image" content={meta.image} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="Muhammad Haikal Budi Kusnan" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={meta.image} />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
      </Head>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          isScrolled
            ? "border-b border-border/60 bg-background/75 py-3 shadow-sm backdrop-blur-xl"
            : "bg-transparent py-5",
        )}
      >
        <nav className="container mx-auto flex items-center justify-between">
          <Link href="/" className="group inline-flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-sm font-bold text-white shadow-[0_8px_20px_rgba(37,99,235,0.35)] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
              H
            </span>
            <span className="clash-grotesk text-lg font-semibold tracking-tight text-foreground">
              Haikal
            </span>
          </Link>

          {/* Desktop menu */}
          <ul className="hidden items-center gap-7 md:flex">
            {navLinks.map((link, i) => (
              <NavItem
                key={link.href}
                href={link.href}
                text={link.text}
                i={i}
              />
            ))}
          </ul>

          {/* Right actions */}
          <div className="hidden items-center gap-2.5 sm:flex">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <a
              href="#contact"
              onClick={handleClick}
              className="clash-grotesk inline-flex items-center rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground shadow-[0_10px_25px_rgba(37,99,235,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
            >
              Contact Me
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 sm:hidden">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                styles.burger,
                "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background/80 p-2 backdrop-blur-md focus:outline-none",
              )}
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">
                {isOpen ? "Close main menu" : "Open main menu"}
              </span>
              <MenuIcon data-hide={isOpen} />
              <CrossIcon data-hide={!isOpen} />
            </button>
          </div>
        </nav>

        {/* Mobile drawer */}
        <AnimatePresence key="menu">
          {isOpen && (
            <motion.div
              className="fixed inset-0 z-50 flex h-screen w-full flex-col justify-between bg-background/95 backdrop-blur-xl sm:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, type: "spring", bounce: 0.15 }}
            >
              <div className="flex h-20 w-full items-center justify-between border-b px-5">
                <span className="clash-grotesk text-base font-semibold">
                  Menu
                </span>
                <div className="flex items-center gap-2">
                  <ThemeToggle theme={theme} onToggle={toggleTheme} />
                  <button
                    onClick={() => setIsOpen(false)}
                    className="relative grid h-10 w-10 place-items-center rounded-xl border border-border"
                    aria-label="Close main menu"
                  >
                    <CrossIcon data-hide={false} />
                  </button>
                </div>
              </div>

              <ul className="flex flex-col space-y-6 px-6 py-10">
                {navLinks.map((link, i) => (
                  <li key={link.href} onClick={() => setIsOpen(false)}>
                    <NavItem
                      href={link.href}
                      text={link.text}
                      i={i}
                      className="text-2xl"
                    />
                  </li>
                ))}
                <li onClick={() => setIsOpen(false)}>
                  <a
                    href="#contact"
                    onClick={handleClick}
                    className="clash-grotesk inline-flex rounded-full bg-primary px-6 py-3 text-base font-medium text-primary-foreground shadow-lg"
                  >
                    Contact Me
                  </a>
                </li>
              </ul>

              <div className="border-t px-6 py-6 text-sm text-muted-foreground">
                © {new Date().getFullYear()} Muhammad Haikal Budi Kusnan.
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <style jsx global>{`
          html,
          body {
            overflow-y: ${isOpen ? "hidden" : "initial"};
          }
        `}</style>
      </header>

      {/* Preloader */}
      <AnimatePresence mode="wait">
        {isLoading && <Preloader />}
      </AnimatePresence>

      {/* Main content */}
      <main className={cn("container", props.className)}>{children}</main>
      <Footer />
    </>
  );
}

function ThemeToggle({
  theme,
  onToggle,
}: {
  theme: "dark" | "light";
  onToggle: () => void;
}) {
  const nextTheme = theme === "dark" ? "light" : "dark";
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/80 text-foreground shadow-sm backdrop-blur-md transition hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}

function MenuIcon(props: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5 text-foreground"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      {...props}
    >
      <path
        d="M2.5 5H17.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M2.5 10H17.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M2.5 15H17.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CrossIcon(props: IconProps) {
  return (
    <svg
      className="h-5 w-5 text-foreground"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      {...props}
    >
      <path d="M18 6L6 18" />
      <path d="M6 6l12 12" />
    </svg>
  );
}
