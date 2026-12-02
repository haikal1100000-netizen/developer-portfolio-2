import { useEffect } from "react";
import Container from "@/components/Container";
import Hero3DStage from "@/components/Hero3DStage";
import Interactive3DCanvas from "@/components/Interactive3DCanvas";
import Service3DIllustration from "@/components/Service3DIllustration";
import Tilt3DCard from "@/components/Tilt3DCard";
import { Button } from "@/components/ui/button";
import { cn, scrollTo } from "@/lib/utils";
import styles from "@/styles/Home.module.css";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  Code2,
  Cpu,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  MonitorSmartphone,
  Network,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const heroSkills = [
  "Python",
  "Java",
  "HTML",
  "CSS",
  "Git",
  "Basic Network Configuration",
  "Network Troubleshooting",
  "Microsoft Office",
];

const aboutStats = [
  { label: "Years of experience", value: "2+" },
  { label: "Technologies mastered", value: "9+" },
  { label: "Tech Bootcamps", value: "4+" },
];

const projects = [
  {
    category: "Web Productivity App",
    title: "To-Do List Management",
    description:
      "TaskFlow — smart to-do list manager designed for clarity, structured daily workflows, and responsive interaction.",
    tags: ["Web App", "UI/UX", "Task Management"],
    image: "/assets/profil-bandung.mp4",
    href: "https://profilbandung.vercel.app/",
    accent: "from-blue-500/15 via-indigo-500/10 to-cyan-500/15",
  },
  {
    category: "Social Impact Platform",
    title: "Aplikasi Zakat Fitrah",
    description:
      "Aplikasi pengelolaan zakat fitrah for calculating, managing, and recording distribution accurately and transparently.",
    tags: ["Next.js", "Calculation", "Responsive"],
    image: "/assets/zakat-fitrah.mp4",
    href: "https://aplikasi-zakat-fitrah.vercel.app/",
    accent: "from-emerald-500/15 via-teal-500/10 to-sky-500/15",
  },
  {
    category: "Interactive 3D Portfolio",
    title: "Personal Portfolio Website",
    description:
      "Personal portfolio showcasing projects, organizational leadership, and technical experience with interactive 3D visuals.",
    tags: ["Next.js", "TypeScript", "3D Web"],
    image: "/assets/personal-portfolio.mp4",
    href: "https://developer-portfolio-2-7uoo4nlzd-haikal1100000-netizens-projects.vercel.app/",
    accent: "from-violet-500/15 via-fuchsia-500/10 to-indigo-500/15",
  },
];

const experiences = [
  {
    title: "HIMASKOM",
    role: "Research and Technology Division Organization",
    organization: "Diponegoro University",
    image: "/assets/himaskom.jpeg",
    imageAlt: "HIMASKOM members at an event",
    href: "https://www.instagram.com/himaskomundip?utm_source=ig_web_button_share_sheet&exln=ZDNlZDc0MzIxNw==",
    description:
      "Supports activities in the fields of research and technology, including the Computer Engineering Study Club program, designed to assist students in preparing for coursework and examinations.",
  },
  {
    title: "Paskibraka",
    role: "Extracurricular Leader",
    organization: "SMA Negeri 1 Sooko",
    image: "/assets/paskibraka.jpeg",
    imageAlt: "Paskibraka team members in uniform",
    href: "https://www.instagram.com/pasbrasoo_jaya?utm_source=ig_web_button_share_sheet&obrf=ZDNlZDc0MzIxNw==",
    description:
      "Led the Paskibraka extracurricular program, fostering discipline, team coordination, a sense of responsibility, and leadership skills.",
  },
  {
    title: "Steering Committee Member",
    role: "Paskibraka",
    organization: "SMA Negeri 1 Sooko",
    image: "/assets/paskibraka-steering-committee.jpeg",
    imageAlt: "Paskibraka steering committee members in uniform",
    href: "https://www.instagram.com/osissman1sooko?utm_source=ig_web_button_share_sheet&mdxt=ZDNlZDc0MzIxNw==",
    description:
      "Contributed to organizational planning, coordination, and evaluation of activities while supporting team collaboration and the successful execution of programs.",
  },
  {
    title: "Jelajah Diponegoro 2026",
    role: "Event Committee Candidate",
    organization: "Diponegoro University",
    image: "/assets/jelajah-diponegoro.jpeg",
    imageAlt: "Jelajah Diponegoro event committee members",
    href: "https://www.instagram.com/jelajahdiponegoro?utm_source=ig_web_button_share_sheet&vrfl=ZDNlZDc0MzIxNw==",
    description:
      'Experience as a committee member for the "Jelajah Diponegoro 2026" event, themed "Step Into the Universe, Step Into Your Future."',
  },
];

const services = [
  {
    service: "Programming & Software Development",
    description:
      "Building simple applications and software solutions using programming languages such as C++, Java, and Python.",
    icon: Code2,
    category: "Programming",
    variant: "indigo" as const,
  },
  {
    service: "Computer Networking",
    description:
      "Studying computer network configuration, TCP/IP fundamentals, IP addressing, and network troubleshooting.",
    icon: Network,
    category: "Networking",
    variant: "cyan" as const,
  },
  {
    service: "Web Development",
    description:
      "Creating simple websites using HTML, CSS, and JavaScript, with a focus on structure, visual design, and user experience.",
    icon: MonitorSmartphone,
    category: "Web Development",
    variant: "violet" as const,
  },
  {
    service: "Computer Systems & Digital Logic",
    description:
      "Studying digital systems, Boolean logic, logic circuits, and the fundamentals of embedded systems as part of Computer Engineering.",
    icon: Cpu,
    category: "Computer Engineering",
    variant: "amber" as const,
  },
  {
    service: "IT Support & Troubleshooting",
    description:
      "Understanding the basics of identifying computer hardware and software issues, as well as the process of resolving technical problems.",
    icon: Wrench,
    category: "IT Support",
    variant: "rose" as const,
  },
];

const socials = [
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

export default function Home() {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    function handleScroll() {
      let currentSection = "";
      sections.forEach((section) => {
        const el = section as HTMLElement;
        if (window.scrollY >= el.offsetTop - 260) {
          currentSection = el.getAttribute("id") ?? "";
        }
      });

      navLinks.forEach((link) => {
        link.classList.remove("nav-active");
        if (link.getAttribute("href") === `#${currentSection}`) {
          link.classList.add("nav-active");
        }
      });
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Container>
      {/* Hero Section */}
      <section
        id="home"
        className="relative flex min-h-[calc(100vh-2rem)] flex-col items-center justify-between gap-10 pb-10 pt-28 lg:flex-row lg:gap-8 lg:pt-24"
      >
        {/* Left Hero Typography & Actions */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative z-20 flex w-full flex-col items-start space-y-5 lg:w-[50%]"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] text-primary">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            HELLO, I&apos;M
          </span>

          <h1 className="clash-grotesk text-4xl font-bold leading-[1.04] tracking-tight text-foreground sm:text-6xl xl:text-[4.15rem]">
            Muhammad Haikal
            <br />
            <span className="text-gradient">Budi Kusnan.</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Computer Engineering Student at{" "}
            <span className="font-medium text-foreground">
              Diponegoro University
            </span>{" "}
            | Interested in Software Development, Robotics, Embedded Systems &amp;
            Computer Networking.
          </p>

          {/* Skill Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {heroSkills.map((skill) => (
              <span key={skill} className={styles.pill}>
                {skill}
              </span>
            ))}
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link href="mailto:haikal1100000@gmail.com">
              <Button className="rounded-full px-7 py-6 text-sm font-semibold shadow-[0_14px_30px_rgba(37,99,235,0.32)] transition-transform hover:-translate-y-0.5">
                Get in touch <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
            <Button
              variant="outline"
              onClick={() => scrollTo(document.querySelector("#about"))}
              className="rounded-full border-border/80 bg-card/75 px-7 py-6 text-sm font-semibold backdrop-blur-md transition-transform hover:-translate-y-0.5"
            >
              Learn more
            </Button>
          </div>

          {/* Social Circles */}
          <div className="flex items-center gap-3 pt-1">
            {socials.map(({ label, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={styles.socialCircle}
              >
                <Icon className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Right Hero Open 3D Stage */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="relative z-10 w-full lg:w-[50%]"
        >
          <Hero3DStage />
        </motion.div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Cutout Portrait + Aurora + Floating 3D Photo Cards */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className={cn(
              styles.aboutAura,
              "relative mx-auto flex w-full max-w-md items-center justify-center lg:col-span-5",
            )}
          >
            <div className="relative z-10 flex h-[380px] w-full items-end justify-center sm:h-[430px]">
              <Image
                src="/assets/about-portrait.png"
                alt="Muhammad Haikal Budi Kusnan"
                fill
                sizes="(max-width: 768px) 320px, 420px"
                className="object-contain object-bottom drop-shadow-[0_24px_40px_rgba(15,23,42,0.22)]"
              />
            </div>

            {/* Floating 3D Polaroid 1 */}
            <Tilt3DCard
              maxTilt={14}
              className="absolute -left-3 bottom-5 z-20 hidden w-36 overflow-hidden rounded-2xl border border-white/50 bg-card/90 p-1.5 shadow-xl backdrop-blur-md sm:block"
            >
              <div className="relative h-24 w-full overflow-hidden rounded-xl">
                <Image
                  src="/assets/about-event.jpeg"
                  alt="At a technology event"
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </div>
              <p className="mt-1.5 px-1 text-center text-[10px] font-medium text-muted-foreground">
                Tech Event
              </p>
            </Tilt3DCard>

            {/* Floating 3D Polaroid 2 */}
            <Tilt3DCard
              maxTilt={14}
              className="absolute -right-3 top-6 z-20 hidden w-36 overflow-hidden rounded-2xl border border-white/50 bg-card/90 p-1.5 shadow-xl backdrop-blur-md sm:block"
            >
              <div className="relative h-24 w-full overflow-hidden rounded-xl">
                <Image
                  src="/assets/about-campus.jpeg"
                  alt="Diponegoro University campus"
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </div>
              <p className="mt-1.5 px-1 text-center text-[10px] font-medium text-muted-foreground">
                UNDIP Campus
              </p>
            </Tilt3DCard>
          </motion.div>

          {/* Right: Editorial Bio + 3D Stat Cards + Actions */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Profile
              </span>
              <h2 className="clash-grotesk text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                About Me.
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                I am passionate about technology, problem-solving, and
                innovation, with practical knowledge of Python, Java,
                Object-Oriented Programming (OOP), HTML, CSS, and basic network
                configuration and troubleshooting. I also have experience using
                Git and Microsoft Office applications, including Word, Excel,
                and PowerPoint. Through leadership roles, organizational
                activities, and event coordination, I have developed strong
                communication, teamwork, analytical thinking, and attention to
                detail. I am eager to apply my technical skills to real-world
                projects, gain hands-on experience, and continuously grow both
                personally and professionally.
              </p>
            </div>

            {/* 3D Stat Cards */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5">
              {aboutStats.map((stat) => (
                <Tilt3DCard
                  key={stat.label}
                  maxTilt={10}
                  className="rounded-2xl border border-border/80 bg-card/85 p-4 shadow-[0_14px_30px_rgba(15,23,42,0.06)] backdrop-blur-md sm:p-5"
                >
                  <span className="clash-grotesk text-gradient block text-3xl font-bold sm:text-4xl">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground sm:text-sm">
                    {stat.label}
                  </span>
                </Tilt3DCard>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                onClick={() => scrollTo(document.querySelector("#projects"))}
                className="rounded-full px-6 py-5 text-sm font-semibold shadow-[0_12px_26px_rgba(37,99,235,0.28)]"
              >
                See my works
              </Button>
              <Link href="mailto:haikal1100000@gmail.com">
                <Button
                  variant="outline"
                  className="rounded-full border-emerald-400/50 bg-emerald-500/10 px-6 py-5 text-sm font-semibold text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
                >
                  Contact Me
                </Button>
              </Link>
              <div className="ml-auto flex items-center gap-2 sm:ml-2">
                {socials.map(({ label, href, icon: Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={styles.socialCircle}
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section (Horizontal Split 3D Showcase Cards) */}
      <section id="projects" className="py-16 lg:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              ✨ Portfolio
            </span>
            <h2 className="clash-grotesk mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Building skills. Creating impact.
            </h2>
            <p className="mt-2 max-w-2xl text-base text-muted-foreground">
              From software development and computer engineering projects to
              organizational experiences, showcasing technical skills and
              creativity.
            </p>
          </div>
          <Link
            href="https://github.com/haikal1100000-netizen"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            See All on GitHub <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="space-y-7">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
            >
              <Tilt3DCard
                maxTilt={5}
                className="overflow-hidden rounded-[2rem] border border-border/80 bg-card/90 p-5 shadow-[0_20px_50px_rgba(15,23,42,0.08)] backdrop-blur-md sm:p-7"
              >
                <div className="grid items-center gap-7 lg:grid-cols-12">
                  {/* Left: Project Demo Video */}
                  <div
                    className={cn(
                      "relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br p-3 lg:col-span-6",
                      project.accent,
                    )}
                    style={{ transform: "translateZ(18px)" }}
                  >
                    <Link
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block overflow-hidden rounded-xl shadow-md"
                    >
                      <video
                        src={project.image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        className="aspect-video w-full rounded-xl object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </Link>
                  </div>

                  {/* Right: Details & Action */}
                  <div className="flex flex-col items-start space-y-4 lg:col-span-6 lg:pl-4">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {project.category}
                    </span>
                    <h3 className="clash-grotesk text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="text-base leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pt-2"
                    >
                      <Button className="rounded-full px-6 py-5 text-sm font-semibold shadow-[0_10px_24px_rgba(37,99,235,0.25)]">
                        View Details <ExternalLink className="ml-1.5 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experiences Section (2x2 3D Tilt Cards Grid) */}
      <section id="experiences" className="py-16 lg:py-20">
        <div className="mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Leadership &amp; Organization
          </span>
          <h2 className="clash-grotesk mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Experiences
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {experiences.map((exp, idx) => (
            <motion.div
              key={`${exp.title}-${exp.organization}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
            >
              <Link
                href={exp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
              >
                <Tilt3DCard
                  maxTilt={6}
                  className="flex h-full flex-col justify-between rounded-[1.75rem] border border-border/80 bg-card/90 p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)] backdrop-blur-md transition-colors hover:border-primary/40"
                >
                  <div>
                    <div
                      className="relative mb-5 h-56 w-full overflow-hidden rounded-2xl bg-muted/40"
                      style={{ transform: "translateZ(16px)" }}
                    >
                      <Image
                        src={exp.image}
                        alt={exp.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {exp.role}
                    </span>
                    <h3 className="clash-grotesk mt-3 text-xl font-bold text-foreground">
                      {exp.title}
                    </h3>
                    <p className="text-sm font-medium text-muted-foreground">
                      {exp.organization}
                    </p>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {exp.description}
                  </p>
                </Tilt3DCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Section (Authentic Intro + 5 Services in balanced 3x2 3D Grid) */}
      <section id="services" className="py-16 lg:py-20">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {/* Intro Card (Cell 1 of 6) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
          >
            <Tilt3DCard
              maxTilt={7}
              className="flex h-full flex-col justify-between rounded-[1.75rem] border border-primary/25 bg-gradient-to-br from-primary/15 via-card/90 to-secondary/15 p-7 shadow-[0_18px_45px_rgba(37,99,235,0.1)] backdrop-blur-md"
            >
              <div className="space-y-4">
                <span className="inline-block rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Interests &amp; Skills
                </span>
                <h2 className="clash-grotesk text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
                  Need a tech solution?
                  <br />
                  <span className="text-gradient">Let&apos;s build it.</span>
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  I&apos;m a Computer Engineering student passionate about
                  programming, computer networks, and technology. I&apos;m
                  always learning, exploring new ideas, and building projects to
                  develop my technical skills.
                </p>
              </div>
              <div className="pt-6">
                <Link href="#contact">
                  <Button className="rounded-full px-6 py-5 text-sm font-semibold shadow-md">
                    Let&apos;s Connect <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </Tilt3DCard>
          </motion.div>

          {/* 5 Authentic Services with 3D Layered Illustrations */}
          {services.map((service, idx) => (
            <motion.div
              key={service.service}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx + 1) * 0.05 }}
            >
              <Tilt3DCard
                maxTilt={8}
                className="flex h-full flex-col justify-between rounded-[1.75rem] border border-border/80 bg-card/90 p-5 shadow-[0_18px_45px_rgba(15,23,42,0.06)] backdrop-blur-md"
              >
                <div>
                  <Service3DIllustration
                    icon={service.icon}
                    variant={service.variant}
                    badgeText={service.category}
                  />
                  <h3 className="clash-grotesk mt-5 text-xl font-bold tracking-tight text-foreground">
                    {service.service}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 pt-2">
                  <Link href="#contact">
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full rounded-full font-semibold hover:bg-primary hover:text-primary-foreground"
                    >
                      Get in touch
                    </Button>
                  </Link>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact / Collaboration CTA Section with Subtle 3D Orbitals */}
      <section id="contact" className="py-14 lg:py-20">
        <div
          className={cn(
            styles.collabBanner,
            "rounded-[2.25rem] border border-border/80 bg-card/75 px-6 py-16 text-center shadow-[0_24px_70px_rgba(79,70,229,0.12)] backdrop-blur-xl sm:px-10 sm:py-20",
          )}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-85"
          >
            <Interactive3DCanvas mode="collab" />
          </div>

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="inline-block rounded-full border border-primary/25 bg-background/80 px-4 py-1 text-xs font-semibold tracking-[0.18em] text-primary backdrop-blur-md">
              CONTACT
            </span>
            <h2 className="clash-grotesk mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Let&apos;s <span className="text-gradient">Connect</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Interested in technology, software development, and computer
              networking? Feel free to reach out for collaboration, discussions,
              or new opportunities!
            </p>

            <div className="mt-8 flex justify-center">
              <Link href="mailto:haikal1100000@gmail.com">
                <Button className="rounded-full px-9 py-6 text-base font-semibold shadow-[0_16px_36px_rgba(37,99,235,0.38)] transition-transform hover:-translate-y-1">
                  Get in touch <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Tilt3DCard
                    maxTilt={10}
                    className="flex items-center justify-center gap-3 rounded-2xl border border-border/80 bg-background/85 px-5 py-4 text-sm font-semibold text-foreground shadow-sm backdrop-blur-md transition-colors hover:border-primary/40"
                  >
                    <Icon className="h-5 w-5 text-primary" />
                    <span>{label}</span>
                  </Tilt3DCard>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
}
