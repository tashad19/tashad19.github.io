type Entry = {
  title: string;
  meta: string;
  body: string[];
};

const experience: Entry[] = [
  {
    title: "Elanco / Software Engineer",
    meta: "August 2026 - Present, Bengaluru, India",
    body: [
      "Building and improving full-stack applications for internal clinical data platforms, focusing on usability, workflows, and data visualisation.",
    ],
  },
  {
    title: "Evobi Automations / Intern, Full Stack Development",
    meta: "January 2026 - July 2026, Bengaluru, India",
    body: [
      "Built a content authoring platform and interactive learning experiences for robotics education.",
    ],
  },
  {
    title: "SUN Mobility / Intern, Data Science & Backend",
    meta: "May 2025 - June 2025, Bengaluru, India",
    body: [
      "Worked on battery analytics, machine learning-based fault forecasting, and backend data pipelines.",
    ],
  },
];

function CVEntry({ entry }: { entry: Entry }) {
  return (
    <article className="cv-entry border-t border-line py-7">
      <h3 className="text-xl font-medium tracking-tight">{entry.title}</h3>
      <p className="mt-1 font-mono text-xs text-faint">{entry.meta}</p>
      {entry.body.map((paragraph) => (
        <p key={paragraph} className="mt-3 leading-relaxed text-muted">{paragraph}</p>
      ))}
    </article>
  );
}

export const metadata = { title: 'CV — Tashadur Rahman' };

export default function CVPage() {
  return (
    <div className="cv-page">
      <header className="mb-14">
        <h1 className="text-4xl font-medium tracking-[-0.055em] sm:text-5xl">
          Tashadur Rahman<span className="text-accent">.</span>
        </h1>
        <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
          <a href="mailto:tashadurrahman1924@gmail.com">tashadurrahman1924@gmail.com</a>
          <span>Bengaluru, IN</span>
          <a href="https://www.linkedin.com/in/tashadur-rahman/">linkedin.com/in/tashadur-rahman</a>
        </p>
        <p className="mt-7 text-lg leading-relaxed tracking-tight text-muted sm:text-xl">
          I love solving challenging engineering problems, building great products, and exploring new technologies and ideas.
          My work spans full-stack engineering, AI and LLM applications, computer vision, and game development, with a growing interest in agentic AI.
        </p>
        <a
          href="/Resume___SDE.pdf"
          download
          className="cv-download pill mt-6"
        >
          Download PDF <span aria-hidden="true">↓</span>
        </a>
      </header>

      <section className="mb-10">
        <h2 className="mb-6 print:mb-2">Experience</h2>
        {experience.map(entry => <CVEntry key={entry.title} entry={entry} />)}
      </section>

      <section>
        <h2 className="mb-6 print:mb-2">Education</h2>
        <CVEntry entry={{
          title: "Vellore Institute of Technology (VIT) / Bachelor of Technology (B.Tech.), Computer Science Engineering with specialization in AI & Robotics",
          meta: "2022 - 2026",
          body: ["Ranked 16th among engineering institutions in India (NIRF 2025)"],
        }} />
      </section>
    </div>
  );
}
