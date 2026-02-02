import { useMemo, useState } from "react";

type Links = {
  email: string;
  github: string;
  linkedin: string;
  resume: string;
};

type Project = {
  title: string;
  summary: string;
  stack: string[];
  highlights: string[];
  links?: { repo?: string; demo?: string };
};

type Experience = {
  role: string;
  company: string;
  location: string;
  dates: string;
  tech: string[];
  bullets: string[];
};

function Pill({ children }: { children: string }) {
  return <span className="pill">{children}</span>;
}

function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="section" id={id}>
      <div className="sectionHeader">
        <h2>{title}</h2>
        {subtitle ? <p className="muted">{subtitle}</p> : null}
      </div>
      {children}
    </section>
  );
}

function ProjectCard({
  title,
  summary,
  stack,
  highlights,
  links,
}: Project) {
  return (
    <div className="card projectCard">
      <div className="projectTop">
        <h3>{title}</h3>
        <p className="muted">{summary}</p>
      </div>

      <div className="stackRow">
        {stack.map((s) => (
          <Pill key={s}>{s}</Pill>
        ))}
      </div>

      <ul className="bullets">
        {highlights.map((h, idx) => (
          <li key={idx}>{h}</li>
        ))}
      </ul>

      <div className="cardActions">
        {links?.repo ? (
          <a className="btn secondary" href={links.repo} target="_blank" rel="noreferrer">
            GitHub Repo
          </a>
        ) : null}
        {links?.demo ? (
          <a className="btn primary" href={links.demo} target="_blank" rel="noreferrer">
            Live Demo
          </a>
        ) : null}
      </div>
    </div>
  );
}

function ExperienceItem({
  role,
  company,
  location,
  dates,
  bullets,
  tech,
}: Experience) {
  return (
    <div className="card expCard">
      <div className="expTop">
        <div>
          <h3 className="expRole">{role}</h3>
          <div className="muted">
            <strong>{company}</strong> • {location}
          </div>
        </div>
        <div className="expDates">{dates}</div>
      </div>

      <div className="stackRow">
        {tech.map((t) => (
          <Pill key={t}>{t}</Pill>
        ))}
      </div>

      <ul className="bullets">
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

function Header({ links }: { links: Links }) {
  return (
    <header className="header">
      <div className="container headerInner">
        <a className="logo" href="#top">
          Vineeth Reddy<span className="logoDot">.</span>
        </a>

        <nav className="nav">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="navCtas">
          <a className="btn secondary" href={links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="btn primary" href={links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footerInner">
        <div className="muted">© {new Date().getFullYear()} Vineeth Reddy Aleti</div>
        <div className="muted">Built with React + Vite</div>
      </div>
    </footer>
  );
}

export default function App() {
  // ✅ Replace with your real links
  const links: Links = useMemo(
    () => ({
      email: "aletivineethreddy22@gmail.com",
      github: "https://github.com/Vineethgi2",
      linkedin: "https://www.linkedin.com/in/vineeth-reddy-aleti-58b2b9296/",
      resume: "https://drive.google.com/your-resume-link",
    }),
    []
  );

  // ✅ Replace project repo/demo links with your real links
  const projects: Project[] = useMemo(
    () => [
      {
        title: "Frontend Ops Portal (React Dashboard)",
        summary:
          "A responsive admin-style web app demonstrating authentication flow, protected routes, reusable components, and REST API integration.",
        stack: ["React", "TypeScript", "React Router", "HTML/CSS", "REST API"],
        highlights: [
          "Built Login/Signup flow + protected routes using a session token pattern.",
          "Dashboard with KPI cards + CRUD task management (add/update/delete).",
          "Users page integrates REST API and implements search/filter for table data.",
          "Responsive layout with reusable sidebar and consistent UI patterns.",
        ],
        links: {
          repo: "https://github.com/Vineethgi2/ops-portal",
          demo: "https://your-demo-link.vercel.app",
        },
      },
      {
        title: "WellNest (React Native Wellness App)",
        summary:
          "Mobile wellness app concept with habit tracking and AI-driven coaching UX; focuses on clean UI architecture and smooth interactions.",
        stack: ["React Native", "TypeScript", "Redux Toolkit", "Animations"],
        highlights: [
          "Implemented onboarding, authentication UI, and core navigation flows.",
          "Designed reusable UI components and screen templates for consistent UX.",
          "Integrated API workflows and error handling patterns for reliability.",
        ],
        links: {
          repo: "https://github.com/Vineethgi2/WellNest",
        },
      },
      // {
      //   title: "CareEzy (SwiftUI Hospital App)",
      //   summary:
      //     "iOS SwiftUI project enabling appointment booking, payments, emergency services and ambulance tracking workflows.",
      //   stack: ["SwiftUI", "iOS", "UI/UX", "API Integration"],
      //   highlights: [
      //     "Built registration/login, appointment booking, and payment flow screens.",
      //     "Designed reusable SwiftUI components and clean view structure.",
      //     "Implemented location-based UX concept for nearby hospitals and emergency actions.",
      //   ],
      //   links: {
      //     repo: "https://github.com/yourusername/careezy",
      //   },
      // },
      // {
      //   title: "React Native UI + Auth Modules (Code Samples)",
      //   summary:
      //     "A set of RN modules focused on UI screens, authentication flows, form validation, and API integration patterns.",
      //   stack: ["React Native", "TypeScript", "REST", "JWT/OAuth"],
      //   highlights: [
      //     "Built reusable input components, validation utilities, and clean layouts.",
      //     "Standardized networking + error handling and auth token storage patterns.",
      //     "Improved usability with consistent navigation and responsive screens.",
      //   ],
      //   links: {
      //     repo: "https://github.com/yourusername/react-native-auth-ui",
      //   },
      // },
    ],
    []
  );

  const experience: Experience[] = useMemo(
    () => [
      {
        role: "Software Engineer – Mobile (React Native)",
        company: "Adven Technologies Inc",
        location: "Plano, TX",
        dates: "Apr 2025 – Present",
        tech: ["React Native", "TypeScript", "Redux Toolkit", "REST APIs", "CI/CD"],
        bullets: [
          "Develop and maintain cross-platform iOS/Android features using React Native + TypeScript.",
          "Build reusable UI components and responsive layouts with Flexbox for multi-device consistency.",
          "Integrate REST APIs with centralized error handling and async workflows.",
          "Optimize performance with memoization, render tuning, and FlatList optimizations.",
          "Support release workflows (TestFlight/Play Console) and collaborate in Agile/Scrum.",
        ],
      },
      {
        role: "React Native Developer",
        company: "Picktime Pvt Ltd",
        location: "Hyderabad, India",
        dates: "Jan 2023 – Dec 2023",
        tech: ["React Native", "TypeScript", "Redux Toolkit", "Payments", "Notifications"],
        bullets: [
          "Delivered customer-facing features end-to-end with TypeScript + Redux Toolkit.",
          "Built reusable UI modules (forms, modals, bottom sheets, templates) to speed delivery.",
          "Integrated third-party services (payments, calendar APIs) and standardized networking.",
          "Enhanced performance with lazy loading, render optimization, and efficient state updates.",
        ],
      },
      {
        role: "Mobile Developer (React Native & iOS)",
        company: "Ecosleek Tech Pvt Ltd",
        location: "Hyderabad, India",
        dates: "Aug 2020 – Dec 2022",
        tech: ["React Native", "JavaScript", "Redux", "iOS (Swift basics)", "Maps/Payments"],
        bullets: [
          "Built and maintained cross-platform features; collaborated with backend teams on API contracts.",
          "Implemented Redux/Context patterns and reusable UI components for scalable UX.",
          "Contributed to native iOS enhancements and device-level features (secure storage, notifications).",
        ],
      },
    ],
    []
  );

  const skillGroups = useMemo(
    () => [
      {
        name: "Frontend",
        skills: [
          "React",
          "TypeScript",
          "JavaScript (ES6+)",
          "HTML5",
          "CSS3",
          "Responsive UI",
          "Accessibility basics",
        ],
      },
      {
        name: "Mobile",
        skills: ["React Native", "Redux Toolkit", "React Navigation", "AsyncStorage/Secure Storage", "Push Notifications"],
      },
      {
        name: "API & Data",
        skills: ["REST APIs", "Axios/Fetch", "Async workflows", "Error handling", "Auth (JWT/OAuth)"],
      },
      {
        name: "Quality & Delivery",
        skills: ["Jest", "React Native Testing Library", "Debugging", "Release validation", "CI/CD (GitHub Actions/Bitrise/Jenkins)"],
      },
      {
        name: "Tools",
        skills: ["Git", "Jira", "Postman", "VS Code", "Xcode", "Android Studio"],
      },
    ],
    []
  );

  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // ignore
    }
  };

  return (
    <div id="top">
      <Header links={links} />

      <main className="main">
        <div className="container hero">
          <div className="heroLeft">
            <div className="badge">Frontend + Mobile Engineer • React / React Native / TypeScript</div>

            <h1>
              Vineeth Reddy Aleti<span className="accent">.</span>
            </h1>

            <p className="heroSub">
              FrontEnd Software Engineer with <strong>4+ years</strong> building production Web and Mobile(iOS&Android) apps using React, React
              Native and TypeScript, and modern web UI with React. Focused on reusable components, API integrations,
              performance optimization, and clean architecture.
            </p>

            <div className="heroCtas">
              <a className="btn primary" href="#projects">
                View Projects
              </a>
              <a className="btn secondary" href={links.resume} target="_blank" rel="noreferrer">
                Resume
              </a>
              <button className="btn ghost" onClick={copyEmail} type="button">
                {copied ? "Email copied!" : "Copy Email"}
              </button>
            </div>

            <div className="heroMeta">
              <div className="metaItem">
                <div className="metaLabel">Core Focus</div>
                <div className="metaValue">React UI • React Native • TypeScript</div>
              </div>
              <div className="metaItem">
                <div className="metaLabel">Strengths</div>
                <div className="metaValue">UI Architecture • APIs • Performance • Delivery</div>
              </div>
            </div>
          </div>

          <div className="heroRight">
            <div className="card heroCard">
              <h3>What I build</h3>
              <ul className="bullets">
                <li>Responsive web dashboards and component-driven UIs</li>
                <li>Cross-platform mobile apps with secure auth + API integrations</li>
                <li>Reusable UI systems that scale across screens/features</li>
                <li>Performance-focused experiences (render tuning, list optimization)</li>
              </ul>

              <div className="quickLinks">
                <a href={links.github} target="_blank" rel="noreferrer">
                  GitHub →
                </a>
                <a href={links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn →
                </a>
              </div>
            </div>
          </div>
        </div>

        <Section
          id="projects"
          title="Projects"
          subtitle="Web + mobile work demonstrating UI architecture, auth flows, API integration, and performance."
        >
          <div className="grid">
            {projects.map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))}
          </div>
        </Section>

        <Section
          id="experience"
          title="Experience"
          subtitle="Professional work across mobile and frontend development with production delivery experience."
        >
          <div className="stack">
            {experience.map((e) => (
              <ExperienceItem key={e.company + e.dates} {...e} />
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills" subtitle="Tools and technologies aligned with frontend and mobile roles.">
          <div className="grid skillsGrid">
            {skillGroups.map((g) => (
              <div className="card" key={g.name}>
                <h3>{g.name}</h3>
                <div className="stackRow wrap">
                  {g.skills.map((s) => (
                    <Pill key={s}>{s}</Pill>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="about" title="About" subtitle="How I work and what you can expect if we collaborate.">
          <div className="card">
            <p>
              I’m a FrontEnd Software Engineer with 4+ years of experience in building production level Web and Mobile(iOS&Android)
              applications using React, React Native, TypeScript, and JavaScript. I work closely with designers and backend
              engineers to translate requirements into clean UI and reliable API-driven experiences.
            </p>
            <p>
              I focus on reusable component patterns, predictable state management, and performance optimization
              (render tuning, list virtualization, avoiding unnecessary re-renders). I also care about production
              quality—debugging, regression support, CI/CD collaboration, and release validation.
            </p>
          </div>
        </Section>

        <Section id="contact" title="Contact" subtitle="If you'd like to discuss a role, feel free to reach out.">
          <div className="grid contactGrid">
            <div className="card">
              <h3>Get in touch</h3>
              <div className="contactRow">
                <span className="muted">Email</span>
                <span className="mono">{links.email}</span>
              </div>
              <div className="contactRow">
                <span className="muted">GitHub</span>
                <a href={links.github} target="_blank" rel="noreferrer">
                  {links.github}
                </a>
              </div>
              <div className="contactRow">
                <span className="muted">LinkedIn</span>
                <a href={links.linkedin} target="_blank" rel="noreferrer">
                  {links.linkedin}
                </a>
              </div>

              <div className="cardActions">
                <a className="btn primary" href={`mailto:${links.email}`}>
                  Email Me
                </a>
                <a className="btn secondary" href={links.resume} target="_blank" rel="noreferrer">
                  Resume
                </a>
              </div>
            </div>

            <div className="card">
              <h3>Recruiter-friendly summary</h3>
              <p className="muted">
                Frontend + Mobile Engineer (React / React Native / TypeScript) with 4+ years building production apps.
                Strong in reusable UI, API integration, performance tuning, and cross-functional collaboration.
              </p>

              <div className="stackRow wrap">
                <Pill>React</Pill>
                <Pill>TypeScript</Pill>
                <Pill>React Native</Pill>
                <Pill>REST APIs</Pill>
                <Pill>Redux Toolkit</Pill>
                <Pill>CI/CD</Pill>
              </div>
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
