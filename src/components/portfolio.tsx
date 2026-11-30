"use client";

import Image from "next/image";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clapperboard,
  Copy,
  Mail,
  Menu,
  MoveRight,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import ParticleField from "@/components/particle-field";
import {
  contributionCategories,
  contributions,
  education,
  profile,
  skillGroups,
  type Contribution,
  type ContributionCategory,
} from "@/data/portfolio";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Contributions", id: "contributions" },
  { label: "Contact", id: "contact" },
] as const;

const sectionThemes: Record<string, string> = {
  home: "dark",
  about: "cream",
  education: "teal",
  skills: "dark",
  projects: "crimson",
  contributions: "cream",
  beyond: "teal",
  contact: "dark",
};

function subscribeYear(onChange: () => void) {
  const timer = window.setInterval(onChange, 60 * 60 * 1000);
  return () => window.clearInterval(timer);
}

function getClientYear() {
  return new Date().getFullYear();
}

function SocialGlyph({ kind }: { kind: "github" | "linkedin" }) {
  if (kind === "github") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="social-glyph" fill="currentColor">
        <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1 1.51.76 1.51.76.96 1.64 2.52 1.17 3.14.9.1-.7.39-1.17.7-1.44-2.47-.28-5.07-1.24-5.07-5.52 0-1.22.44-2.21 1.16-2.99-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.08 1.14a10.72 10.72 0 0 1 5.6 0c2.13-1.45 3.07-1.14 3.07-1.14.61 1.54.23 2.68.12 2.96.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.23-5.1 5.5.4.35.75 1.03.75 2.08v3.09c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="social-glyph" fill="currentColor">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.8H4.97V9.24h2.96v9.56ZM6.45 7.93a1.72 1.72 0 1 1 .02-3.44 1.72 1.72 0 0 1-.02 3.44ZM19.03 18.8h-2.96v-4.65c0-1.1-.02-2.52-1.54-2.52-1.55 0-1.79 1.2-1.79 2.44v4.73H9.78V9.24h2.84v1.3h.04a3.11 3.11 0 0 1 2.8-1.54c3 0 3.57 1.98 3.57 4.56v5.24Z" />
    </svg>
  );
}

function ExternalAnchor({
  href,
  children,
  className,
  label,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

function SectionKicker({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <p className="section-kicker">
      <span>{number}</span>
      <span className="kicker-rule" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

function SectionTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <h2 className={`section-title ${className}`} data-reveal>{children}</h2>;
}

function TopNavigation({ activeId }: { activeId: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 820) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="monogram" href="#home" aria-label="ASB. — back to home">
          ASB<span>.</span>
        </a>
        <nav className={`primary-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeId === item.id ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
              <span className="nav-active-mark" aria-hidden="true" />
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <ExternalAnchor href={profile.github} label="Archit on GitHub" className="header-icon-link">
            <SocialGlyph kind="github" />
          </ExternalAnchor>
          <a className="header-contact" href="#contact">
            Let’s connect <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </a>
          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        className={`mobile-nav${menuOpen ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {navItems.map((item, index) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            tabIndex={menuOpen ? 0 : -1}
            aria-current={activeId === item.id ? "location" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            <span className="mono">0{index + 1}</span>{item.label}<ArrowUpRight size={17} aria-hidden="true" />
          </a>
        ))}
      </nav>
    </header>
  );
}

function AnimatedStat({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1050;
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(value * eased));
          if (progress < 1) requestAnimationFrame(tick);
        };
        setCount(0);
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className="stat-item" ref={ref}>
      <span className="stat-value">{String(count).padStart(2, "0")}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

function ContributionCard({ contribution }: { contribution: Contribution }) {
  return (
    <details className="contribution-card">
      <summary>
        <span className="contribution-number mono">R55—T{contribution.shortId}</span>
        <span className="contribution-summary-main">
          <span className="contribution-title">{contribution.title}</span>
          <span className="contribution-technology">{contribution.technology}</span>
        </span>
        <span className="pr-status"><span aria-hidden="true" /> PR open</span>
        <ChevronDown className="contribution-chevron" size={19} aria-hidden="true" />
      </summary>
      <div className="contribution-detail">
        <p className="contribution-objective">{contribution.objective}</p>
        <p className="contribution-scope">{contribution.scope}</p>
        <div className="contribution-meta">
          <div>
            <span className="detail-label">Example</span>
            <code>{contribution.example}</code>
          </div>
          <div>
            <span className="detail-label">Test file</span>
            <code>{contribution.testFile}</code>
          </div>
          <div>
            <span className="detail-label">Submitted</span>
            <span>{contribution.submittedAt} · @{contribution.author}</span>
          </div>
        </div>
        <div className="contribution-links">
          <ExternalAnchor href={contribution.issue}>View issue <ArrowUpRight size={15} aria-hidden="true" /></ExternalAnchor>
          <ExternalAnchor href={contribution.pullRequest}>View pull request <ArrowUpRight size={15} aria-hidden="true" /></ExternalAnchor>
        </div>
      </div>
    </details>
  );
}

function ContributionShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<ContributionCategory | "All">("All");
  const visible = selectedCategory === "All"
    ? contributions
    : contributions.filter((item) => item.categories.includes(selectedCategory));

  return (
    <>
      <div className="contribution-intro-row" data-reveal>
        <p className="section-intro-copy">
          Ten small, concrete assignments became a practical tour of browser APIs, accessibility,
          responsive behavior, and automated checks.
        </p>
        <div className="contribution-totals" aria-label="Contribution totals">
          <div><span className="mono">10</span><span>assigned tasks</span></div>
          <div><span className="mono">10</span><span>submitted PRs</span></div>
          <div><span className="mono">01</span><span>repository</span></div>
        </div>
      </div>
      <div className="contribution-control" aria-label="Filter contributions by category">
        <span className="filter-caption mono">FILTER /</span>
        <div className="filter-list" role="group" aria-label="Contribution category filters">
          <button
            type="button"
            className={selectedCategory === "All" ? "is-active" : ""}
            aria-pressed={selectedCategory === "All"}
            onClick={() => setSelectedCategory("All")}
          >
            All <span>{contributions.length}</span>
          </button>
          {contributionCategories.map((category) => {
            const total = contributions.filter((item) => item.categories.includes(category)).length;
            return (
              <button
                key={category}
                type="button"
                className={selectedCategory === category ? "is-active" : ""}
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category} <span>{total}</span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="filter-result" role="status" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "contribution" : "contributions"}
        {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
      </p>
      <div className="contribution-grid">
        {visible.map((contribution) => (
          <ContributionCard key={contribution.id} contribution={contribution} />
        ))}
      </div>
      <details className="verification-note" data-reveal>
        <summary>
          <span><span className="note-index mono">NOTE /</span> Technical verification</span>
          <ChevronDown size={18} aria-hidden="true" />
        </summary>
        <div className="verification-copy">
          <p>
            GitHub currently lists all ten pull requests as open and authored by <code>nonsto07</code>.
            The submitted notes report <code>npm ci</code> and JavaScript syntax checks passing.
            Chromium could not launch in that macOS environment because of a permissions error, so
            the browser assertions are still unverified.
          </p>
        </div>
      </details>
      <div className="repository-link-row">
        <span className="mono">S-AI-PROJECTS / DOM-EXAMPLES</span>
        <ExternalAnchor href="https://github.com/S-AI-Projects/dom-examples" className="text-link">
          Open repository <ArrowUpRight size={17} aria-hidden="true" />
        </ExternalAnchor>
      </div>
    </>
  );
}

function PointCloudIllustration() {
  const points = Array.from({ length: 88 }, (_, index) => {
    const x = 25 + (index % 22) * 15.6;
    const row = Math.floor(index / 22);
    const peak = Math.max(0, 62 - Math.abs(x - 193) * 0.48) * (row % 2 === 0 ? 1 : 0.82);
    const y = 144 - row * 18 - peak + Math.sin(index * 2.1) * 5;
    return { x, y, index };
  });
  const contours = Array.from({ length: 4 }, (_, row) =>
    points
      .filter((point) => Math.floor(point.index / 22) === row)
      .map((point, index) => `${index ? "L" : "M"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`)
      .join(" "),
  ).join(" ");

  return (
    <svg className="terrain-art" viewBox="0 0 390 230" role="img" aria-label="Abstract point-cloud landscape illustrating token surprise values">
      <defs>
        <linearGradient id="terrain-line" x1="20" y1="30" x2="360" y2="170" gradientUnits="userSpaceOnUse">
          <stop stopColor="#335C67" />
          <stop offset=".55" stopColor="#E09F3E" />
          <stop offset="1" stopColor="#FFF3B0" />
        </linearGradient>
        <linearGradient id="terrain-water" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#335C67" stopOpacity=".06" />
          <stop offset="1" stopColor="#335C67" stopOpacity=".38" />
        </linearGradient>
      </defs>
      <path d="M22 155H367" stroke="currentColor" strokeOpacity=".2" strokeDasharray="3 8" />
      <path d="M22 119H367" stroke="currentColor" strokeOpacity=".16" strokeDasharray="3 8" />
      <path d="M22 84H367" stroke="currentColor" strokeOpacity=".12" strokeDasharray="3 8" />
      <path d={contours} stroke="url(#terrain-line)" strokeOpacity=".68" strokeWidth="1.2" />
      <path d="M22 154H367V175H22z" fill="url(#terrain-water)" />
      {points.map((point) => (
        <circle
          key={point.index}
          cx={point.x}
          cy={point.y}
          r={point.index % 11 === 0 ? 2.15 : 1.25}
          fill={point.index % 5 === 0 ? "#E09F3E" : "#FFF3B0"}
          opacity={0.4 + (point.index % 4) * 0.13}
        />
      ))}
      <path d="M238 57 251 37 264 57" stroke="#E09F3E" strokeWidth="1.5" />
      <circle cx="251" cy="35" r="3.5" fill="#FFF3B0" />
      <text x="24" y="194" fill="currentColor" opacity=".54" fontSize="8" fontFamily="monospace">LOW SURPRISE</text>
      <text x="292" y="194" fill="currentColor" opacity=".54" fontSize="8" fontFamily="monospace">HIGH SURPRISE</text>
      <text x="266" y="31" fill="currentColor" fontSize="8" fontFamily="monospace">PEAK / −ln(P)</text>
      <text x="293" y="115" fill="currentColor" fontSize="8" fontFamily="monospace">MEAN WATERLINE</text>
    </svg>
  );
}

function ContactActions() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const field = document.createElement("textarea");
        field.value = profile.email;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        document.execCommand("copy");
        field.remove();
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="contact-actions">
      <a className="button button-primary contact-email" href={`mailto:${profile.email}?subject=Hello%20Archit`}>
        <Mail size={17} aria-hidden="true" /> {profile.email}
      </a>
      <button className="copy-email" type="button" onClick={copyEmail} aria-live="polite">
        {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        {copied ? "Copied to clipboard" : "Copy email"}
      </button>
      <div className="contact-socials">
        <ExternalAnchor href={profile.github} label="Archit on GitHub">
          <SocialGlyph kind="github" /> GitHub <ArrowUpRight size={15} aria-hidden="true" />
        </ExternalAnchor>
        <ExternalAnchor href={profile.linkedin} label="Archit on LinkedIn">
          <SocialGlyph kind="linkedin" /> LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
        </ExternalAnchor>
      </div>
    </div>
  );
}

export default function Portfolio({ initialYear }: { initialYear: number }) {
  const shellRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState("home");
  const [theme, setTheme] = useState("dark");
  const year = useSyncExternalStore(subscribeYear, getClientYear, () => initialYear);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!current) return;
        const id = (current.target as HTMLElement).id;
        setActiveId(id);
        setTheme(sectionThemes[id] ?? "dark");
      },
      { rootMargin: "-36% 0px -48% 0px", threshold: [0.05, 0.2, 0.45, 0.7] },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let context: { revert: () => void } | undefined;
    let cancelled = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    void import("gsap").then(async ({ gsap }) => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !shellRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { y: 22, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 87%", once: true },
            },
          );
        });
        gsap.fromTo(
          ".hero-name-line",
          { yPercent: 105, rotate: 1.5 },
          { yPercent: 0, rotate: 0, duration: 1.05, stagger: 0.12, ease: "power4.out", delay: 0.14 },
        );
      }, shellRef);
    });

    return () => {
      cancelled = true;
      context?.revert();
    };
  }, []);

  const toTop = () => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  return (
    <div className="site-shell" data-theme={theme} ref={shellRef}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <ParticleField />
      <TopNavigation activeId={activeId} />
      <main id="main-content" className="relative">
        <section id="home" className="section hero-section" data-section>
          <div className="page-width hero-layout">
            <div className="hero-copy">
              <SectionKicker number="INTRO / 2026">HELLO, I’M</SectionKicker>
              <h1 className="hero-name" aria-label="Archit Singh Bhadouriya">
                <span className="hero-name-line-wrap"><span className="hero-name-line">ARCHIT SINGH</span></span>
                <span className="hero-name-line-wrap"><span className="hero-name-line">BHADOURIYA<span className="hero-period">.</span></span></span>
              </h1>
              <p className="hero-role">Computer Science Engineering Student<br /><strong>Artificial Intelligence &amp; Machine Learning</strong></p>
              <p className="hero-description">
                Exploring the intersection of artificial intelligence, technology, and creativity.
                Building practical skills at Newton School of Technology through projects and hands-on
                technical contributions.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={17} aria-hidden="true" /></a>
                <a className="button button-quiet" href="#contact">Get in touch <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
              <div className="hero-social-row">
                <ExternalAnchor href={profile.github} label="Archit on GitHub"><SocialGlyph kind="github" /> GitHub</ExternalAnchor>
                <span aria-hidden="true" />
                <ExternalAnchor href={profile.linkedin} label="Archit on LinkedIn"><SocialGlyph kind="linkedin" /> LinkedIn</ExternalAnchor>
              </div>
            </div>
            <div className="hero-art-panel" aria-hidden="true">
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="hero-sun" />
              <div className="hero-coordinate mono">PUNE<br />INDIA</div>
              <div className="hero-side-label mono">AI / LEARNING / CREATIVITY</div>
              <div className="hero-bottom-label"><span className="mono">01 — 08</span><span>CURIOUS BY DEFAULT</span></div>
            </div>
          </div>
          <a className="scroll-prompt" href="#about"><span className="mono">SCROLL TO EXPLORE</span><span className="scroll-line" /><ArrowDown size={15} aria-hidden="true" /></a>
        </section>

        <section id="about" className="section about-section" data-section>
          <div className="page-width">
            <SectionKicker number="01 / INTRODUCTION">ABOUT</SectionKicker>
            <div className="about-grid">
              <div className="about-heading">
                <SectionTitle>Curiosity meets<br /><em>creativity.</em></SectionTitle>
                <div className="portrait-frame" data-reveal>
                  <Image
                    src="/archit-portrait.jpg"
                    alt="Archit Singh Bhadouriya in a black kurta, photographed in a mirror"
                    width={960}
                    height={1280}
                    priority={false}
                    sizes="(max-width: 820px) 82vw, 34vw"
                    className="portrait-image"
                  />
                  <span className="portrait-tag mono">ARCHIT / PUNE</span>
                  <span className="portrait-corner" aria-hidden="true" />
                </div>
              </div>
              <div className="about-copy">
                <p className="about-lede" data-reveal>
                  I’m Archit, a Computer Science Engineering student specializing in Artificial
                  Intelligence and Machine Learning at Newton School of Technology, Pune.
                </p>
                <p data-reveal>
                  I like understanding how technology works, especially artificial intelligence and
                  software development. Through academic projects and practical assignments, I’m
                  developing my programming, problem-solving, and technical testing skills.
                </p>
                <p data-reveal>
                  Video editing gives me another way to explore the creative side of technology. I
                  believe in learning by building, experimenting, and continuously improving.
                </p>
                <div className="stats-row" data-reveal>
                  <AnimatedStat value={1} label="Featured AI project" />
                  <AnimatedStat value={10} label="Academic contributions" />
                  <AnimatedStat value={10} label="Submitted pull requests" />
                </div>
                <p className="stat-footnote mono">FIGURES REFLECT THE WORK SHOWN HERE</p>
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="section education-section" data-section>
          <div className="page-width">
            <SectionKicker number="02 / FOUNDATION">EDUCATION</SectionKicker>
            <div className="education-head">
              <SectionTitle>The foundation<br />of my journey.</SectionTitle>
              <p className="education-aside" data-reveal>Learning the fundamentals<br />one experiment at a time.</p>
            </div>
            <div className="education-entry" data-reveal>
              <div className="education-date mono"><span>2026</span><span className="timeline-stem" /><span>PRESENT</span></div>
              <div className="education-main">
                <p className="education-institution">{education.institution}</p>
                <h3>{education.degree}</h3>
                <p className="education-focus">{education.specialization}</p>
                <div className="education-meta">
                  <span><span className="mono">BATCH</span> {education.batch}</span>
                  <span><span className="mono">LAB</span> {education.lab}</span>
                </div>
              </div>
              <div className="education-interests">
                <p className="mono">AREAS OF INTEREST</p>
                <ul>{education.interests.map((interest, index) => <li key={interest}><span className="mono">0{index + 1}</span>{interest}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section skills-section" data-section>
          <div className="page-width">
            <SectionKicker number="03 / TOOLKIT">TECHNICAL SKILLS</SectionKicker>
            <div className="skills-head">
              <SectionTitle>Learning. Building.<br /><em>Evolving.</em></SectionTitle>
              <p data-reveal>Clear labels matter. Here’s what I use now, what I’ve practiced, and what I’m exploring.</p>
            </div>
            <div className="skills-layout">
              <div className="skills-groups">
                {skillGroups.map((group, index) => (
                  <div className="skill-group" data-reveal key={group.title}>
                    <div className="skill-group-heading">
                      <span className="mono">0{index + 1}</span>
                      <div><h3>{group.title}</h3><p>{group.note}</p></div>
                      <ArrowDownRight size={18} aria-hidden="true" />
                    </div>
                    <div className="skill-tags">
                      {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                    </div>
                  </div>
                ))}
              </div>
              <div className="skill-constellation" aria-hidden="true">
                <svg viewBox="0 0 360 360" className="constellation-lines">
                  <circle cx="180" cy="180" r="128" />
                  <circle cx="180" cy="180" r="78" />
                  <path d="M60 106 180 180l130-81M79 277l101-97 127 77M180 52v256M52 180h256" />
                </svg>
                <span className="constellation-core"><Sparkles size={23} /><small>KEEP<br />EXPLORING</small></span>
                <span className="constellation-node node-python">PYTHON</span>
                <span className="constellation-node node-ai">AI &amp; ML</span>
                <span className="constellation-node node-web">THE WEB</span>
                <span className="constellation-node node-tests">TESTING</span>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section project-section" data-section>
          <div className="page-width">
            <SectionKicker number="04 / FEATURED PROJECT">PROJECT / 01</SectionKicker>
            <div className="project-title-row">
              <SectionTitle>Make the invisible<br />feel <em>tangible.</em></SectionTitle>
              <span className="project-index mono" data-reveal>AI / LLM<br />EDUCATIONAL VISUALIZATION</span>
            </div>
            <div className="project-showcase" data-reveal>
              <div className="project-window">
                <div className="project-window-bar">
                  <span className="window-indicators" aria-hidden="true"><i /><i /><i /></span>
                  <span className="project-window-title mono">PERPLEX / SURPRISE TERRAIN</span>
                  <ExternalAnchor href={profile.project.url} className="window-open" label="Open PERPLEX live project"><ArrowUpRight size={17} /></ExternalAnchor>
                </div>
                <div className="project-window-content">
                  <div className="project-window-copy">
                    <span className="mono project-window-label">A VISUAL STUDY OF LANGUAGE</span>
                    <h3>Every token<br />has a height.</h3>
                    <p>Probability becomes landscape. Surprise becomes terrain.</p>
                    <div className="project-math mono">−ln P(token) <MoveRight size={16} aria-hidden="true" /> elevation</div>
                  </div>
                  <div className="project-visual">
                    <PointCloudIllustration />
                    <span className="visual-caption mono">CONCEPT VISUALIZATION · NOT A SCREENSHOT</span>
                  </div>
                  <div className="project-window-footer mono"><span>PERPLEXITY = e ^ MEAN SURPRISE</span><span>WEBGPU / BROWSER</span></div>
                </div>
              </div>
            </div>
            <div className="project-details">
              <div className="project-description-block">
                <div className="project-title-with-arrow"><h3>{profile.project.title}</h3><ExternalAnchor href={profile.project.url} label="Explore PERPLEX live project"><ArrowUpRight size={21} /></ExternalAnchor></div>
                <p className="project-description">{profile.project.description}</p>
                <p className="project-note"><strong>Two modes:</strong> the walkthrough and lab are educational examples; the optional WebGPU path loads a model in the visitor’s browser.</p>
                <div className="project-actions">
                  <ExternalAnchor href={profile.project.url} className="button button-primary">Explore live project <ArrowUpRight size={16} aria-hidden="true" /></ExternalAnchor>
                  <ExternalAnchor href={profile.project.source} className="button button-outline"><SocialGlyph kind="github" /> View source code <ArrowUpRight size={16} aria-hidden="true" /></ExternalAnchor>
                </div>
              </div>
              <div className="project-facts">
                {profile.project.features.map((feature, index) => (
                  <div className="project-fact" key={feature}><span className="mono">0{index + 1}</span><p>{feature}</p></div>
                ))}
                <div className="project-tech-list"><span className="mono">OBSERVED TECHNOLOGIES</span><div>{profile.project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></div>
              </div>
            </div>
          </div>
        </section>

        <section id="contributions" className="section contributions-section" data-section>
          <div className="page-width">
            <SectionKicker number="05 / OPEN SOURCE">ACADEMIC CONTRIBUTIONS</SectionKicker>
            <div className="contributions-head">
              <SectionTitle>Real contributions.<br /><em>Practical learning.</em></SectionTitle>
              <div className="contributions-stamp" data-reveal><span className="mono">NOV 2026</span><span>10 TASKS<br />1 REPOSITORY</span></div>
            </div>
            <ContributionShowcase />
          </div>
        </section>

        <section id="beyond" className="section beyond-section" data-section>
          <div className="page-width">
            <SectionKicker number="06 / BEYOND CODE">CREATIVE PRACTICE</SectionKicker>
            <div className="beyond-grid">
              <div className="beyond-copy">
                <SectionTitle>Creativity<br />beyond the <em>code.</em></SectionTitle>
                <p>
                  Technology is not limited to programming. Video editing gives me another way to
                  explore visual storytelling and the process of turning ideas into engaging experiences.
                </p>
                <span className="beyond-signoff mono">A DIFFERENT KIND OF TIMELINE</span>
              </div>
              <figure className="film-figure" data-reveal>
                <div className="film-label mono"><Clapperboard size={16} aria-hidden="true" /> STORY / EDIT / CUT</div>
                <div className="film-strip" aria-label="Abstract film-strip animation representing video editing">
                  <div className="film-perforations" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
                  <div className="film-frames">
                    <div className="film-frame frame-one"><span className="frame-sun" /><span className="frame-horizon" /></div>
                    <div className="film-frame frame-two"><span className="frame-arc" /><span className="frame-dot" /></div>
                    <div className="film-frame frame-three"><span className="frame-slice" /><span className="frame-slice" /><span className="frame-slice" /></div>
                    <div className="film-frame frame-four"><span className="frame-sun" /><span className="frame-horizon" /></div>
                  </div>
                  <div className="film-perforations" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
                  <div className="film-playhead" aria-hidden="true"><span><Play size={11} fill="currentColor" /></span></div>
                </div>
                <figcaption className="mono">MOMENTS, RHYTHM, AND THE SPACE BETWEEN</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section" data-section>
          <div className="page-width">
            <SectionKicker number="07 / SAY HELLO">CONTACT</SectionKicker>
            <div className="contact-layout">
              <div>
                <SectionTitle>Let’s create<br />something <em>meaningful.</em></SectionTitle>
                <p className="contact-copy" data-reveal>
                  Interested in technology, artificial intelligence, creative projects, or learning
                  together? Feel free to connect.
                </p>
              </div>
              <ContactActions />
            </div>
            <div className="contact-endnote mono"><span>GOOD WORK STARTS WITH A CONVERSATION</span><span>✳</span><span>AVAILABLE FOR IDEAS &amp; COLLABORATION</span></div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="page-width footer-main">
          <div className="footer-brand"><a className="monogram" href="#home">ASB<span>.</span></a><p>{profile.name}<br />Computer Science · AI &amp; ML<br />Newton School of Technology, Pune</p></div>
          <div className="footer-links"><a href={profile.github} target="_blank" rel="noopener noreferrer"><SocialGlyph kind="github" /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><SocialGlyph kind="linkedin" /> LinkedIn</a><a href={`mailto:${profile.email}`}><Mail size={15} /> Email</a></div>
          <button className="back-to-top" type="button" onClick={toTop}>BACK TO TOP <ArrowUpRight size={16} aria-hidden="true" /></button>
        </div>
        <div className="page-width footer-baseline"><span>© {year} {profile.name}</span><span>DESIGNED WITH CURIOSITY. BUILT WITH PURPOSE.</span><span>ASB / 001</span></div>
      </footer>
    </div>
  );
}
