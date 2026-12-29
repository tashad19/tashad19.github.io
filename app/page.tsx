import Image from "next/image";
import Link from "next/link";
import { LineStudy } from "./components/LineStudy";

const work = [
  {
    company: "Elanco",
    role: "Software Engineer",
    location: "Bengaluru",
    period: "Aug 2026 — Present",
    logo: "/elanco.svg",
  },
  {
    company: "Evobi Automations",
    role: "Full-Stack Developer Intern",
    location: "Bengaluru",
    period: "Jan 2026 — Jul 2026",
    logo: "/evobi.ico",
  },
  {
    company: "Sun Mobility",
    role: "Data Analyst Intern",
    location: "Bengaluru",
    period: "May 2025 — Jun 2025",
    logo: "/sun-mobility.png",
  },
  {
    company: "HumanoidX",
    role: "Programming Lead",
    location: "VIT, Chennai",
    period: "Mar 2023 — Apr 2025",
    logo: "/humanoidx.png",
  },
  {
    company: "Microsoft Innovations Club",
    role: "Competitive Programming Member",
    location: "VIT, Chennai",
    period: "Apr 2023 — Apr 2024",
    logo: "/mic.jpg",
  },
];

const projects = [
  {
    title: "Redline",
    href: "",
    image: "/projects/redline.png",
    description:
      "An autonomous system for investigating and handling failed CI pipelines overnight. I built an Omega-powered workflow that analyzes GitHub Actions failures, localizes problematic code, gathers SonarQube insights, and delegates verified repair plans to Tirion, with automated validation and human review before changes are accepted.",
    links: [
      { label: "Source", href: "https://github.com/tashad19/Redline" },
      { label: "Demo", href: "https://www.youtube.com/watch?v=5KRRMdlvRzk" },
    ],
  },
  {
    title: "ChargeRescue",
    href: "https://charge-rescue.vercel.app/",
    image: "/projects/chargerescue.png",
    description:
      "A real-time EV fleet monitoring and charging recovery system for electric delivery operations. I built an event-driven pipeline using Condense and Kafka that evaluates route feasibility, tracks charger availability, and recommends verified charging alternatives, with a live Next.js dashboard for fleet monitoring and dispatcher decisions.",
    links: [
      { label: "Source", href: "https://github.com/tashad19/ChargeRescue" },
      { label: "Demo", href: "https://www.youtube.com/watch?v=dqLcyS5aP8U" },
    ],
  },
  {
    title: "ThalRakshak",
    href: "https://thal-rakshak.vercel.app/",
    image: "/projects/thalrakshak.png",
    description:
      "A blood donation platform connecting donors, recipients, and hospitals through emergency requests and real-time matching. I built a gamified donation experience with leaderboards and achievements, hospital inventory management, an AI-powered chatbot, and an experimental ML service for image-based blood type prediction.",
    links: [
      { label: "Source", href: "https://github.com/tashad19/ThalRakshak" },
    ],
  },
  {
    title: "Virtual Experiment Sandbox",
    href: "https://ves-pied.vercel.app/",
    image: "/projects/ves.png",
    description:
      "An AI-powered platform that helps professors create interactive experiments without coding. I built a web application integrating Gemini to generate structured experiment content, quizzes, and personalised learning roadmaps, with editable sections and a user-friendly interface for educators.",
    links: [
      { label: "Source", href: "https://github.com/tashad19/VES" }
    ],
  },
];

const expertise = [
  [
    "Full-Stack Engineering",
    "Building end-to-end applications with modern frontend frameworks, backend services, REST APIs, and database-driven systems.",
  ],
  [
    "AI & LLM Applications",
    "Integrating large language models into applications, building AI-powered workflows, and exploring RAG and agentic systems.",
  ],
  [
    "Computer Vision",
    "Developing deep learning solutions for image analysis, semantic segmentation, and visual data processing.",
  ],
  [
    "Game Development",
    "Creating interactive 2D and 3D experiences with Unity and C#, including gameplay mechanics, physics, and procedural systems.",
  ],
];

function Job({ job }: { job: (typeof work)[number] }) {
  return (
    <li className="job">
      {job.logo ? (
        <Image src={job.logo} alt="" width={44} height={44} />
      ) : (
        <span
          className="grid size-11 place-items-center rounded-xl bg-surface text-xl"
          aria-hidden="true"
        >
          {job.company[0]}
        </span>
      )}
      <div>
        <h3>{job.company}</h3>
        <p>{job.role}</p>
      </div>
      <div className="job-meta">
        <span>{job.period}</span>
        <p>{job.location}</p>
      </div>
    </li>
  );
}

function Contact() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href="mailto:tashadurrahman1924@gmail.com" className="pill">
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          stroke="currentColor"
          fill="none"
          strokeWidth="1.7"
        >
          <rect x="2" y="4.5" width="20" height="15" rx="3" />
          <path d="m3 6 8 6a1.7 1.7 0 0 0 2 0l8-6" />
        </svg>
        Email
      </a>
      <a
        href="https://github.com/tashad19"
        className="circle"
        aria-label="GitHub"
      >
        <svg
          aria-hidden="true"
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 .7a11.6 11.6 0 0 0-3.66 22.61c.58.11.79-.25.79-.56v-2.16c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.03 1.78 2.71 1.27 3.37.97.1-.75.4-1.26.73-1.55-2.58-.29-5.29-1.29-5.29-5.73 0-1.27.45-2.3 1.19-3.11-.12-.29-.52-1.47.12-3.07 0 0 .97-.31 3.19 1.19a11 11 0 0 1 5.8 0c2.22-1.5 3.19-1.19 3.19-1.19.64 1.6.24 2.78.12 3.07.74.81 1.19 1.84 1.19 3.11 0 4.45-2.72 5.43-5.3 5.72.42.36.79 1.06.79 2.14v3.19c0 .31.21.68.8.56A11.6 11.6 0 0 0 12 .7Z" />
        </svg>
      </a>
      <a
        href="https://www.linkedin.com/in/tashadur-rahman/"
        className="circle"
        aria-label="LinkedIn"
      >
        <svg
          aria-hidden="true"
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2M4.3 9.3v10.4h3.2V9.3zm1.6-5.2a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8m3.8 5.2v10.4h3.2v-5.2c0-3.4 3.8-3.4 3.8 0v5.2h3.2v-6.1c0-5.7-5.2-5.4-7.1-3V9.3z"
          />
        </svg>
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <div className="home">
      <header className="intro">
        <div>
          <div className="identity">
            <Image
              priority
              src="/profile.jpeg"
              alt=""
              width={48}
              height={48}
              className="rounded-full"
            />
            Software engineer <span aria-hidden="true">/</span>{" "}
            <span className="text-muted">Bengaluru, IN</span>
          </div>
          <h1>
            Tashadur
            <br />
            Rahman<span>.</span>
          </h1>
          <p>
            I&apos;m a Software Engineer at <strong>Elanco</strong>, building
            software across full-stack applications and data platforms. I&apos;m
            interested in intelligent systems, agentic AI, and creating products
            that solve meaningful problems.
          </p>
          <Contact />
        </div>
        <LineStudy />
      </header>

      <section id="work">
        <div className="section-heading">
          <h2>Work</h2>
          <Link href="/cv/">
            View full CV <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div>
          <ul>
            {work.slice(0, 3).map((job) => (
              <Job key={job.company} job={job} />
            ))}
          </ul>
          <details>
            <summary>
              <span className="more">Show university involvement</span>
              <span className="less">Hide university involvement</span>
            </summary>
            <ul>
              {work.slice(3).map((job) => (
                <Job key={job.company} job={job} />
              ))}
            </ul>
          </details>
        </div>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="project">
              <a href={project.href} target="_blank" rel="noopener noreferrer">
                <div className="overflow-hidden rounded-xl">
                  <Image src={project.image} alt="" width={1280} height={600} />
                </div>
                <h3>
                  {project.title}{" "}
                  {project.href !== "" && <span aria-hidden="true">↗</span>}
                </h3>
              </a>
              <p>{project.description}</p>
              <div className="mt-4 flex gap-5 text-sm font-medium">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="expertise">
        <h2>Expertise</h2>
        <div>
          <div className="grid gap-8 sm:grid-cols-2">
            {expertise.map(([title, description]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p className="mt-1.5">{description}</p>
              </div>
            ))}
          </div>
          <p className="mt-9 border-t border-line pt-7">
            I earned my B.Tech. in Computer Science at the Vellore Institute of
            Technology (VIT).
          </p>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-5 border-t border-line py-10 text-sm">
        <a href="mailto:tashadurrahman1924@gmail.com">
          tashadurrahman1924@gmail.com
        </a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
