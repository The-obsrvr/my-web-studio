import { useEffect, useRef, useState } from "react";

import portraitImg from "./assets/selfie.jpg";
import heroBg from "./assets/hero-bg.jpg";
import project01 from "./assets/project-01.jpg";
import project02 from "./assets/project-02.jpg";
import project03 from "./assets/project-03.jpg";

export default function App() {
  return <Index />;
}

type Section = { id: string; label: string };

const SECTIONS: Section[] = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "news", label: "News" },
  { id: "contact", label: "Contact" },
];

/* -------------------- CONTENT (customize freely) -------------------- */

const PROFILE = {
  fullName: "Siddharth Bhargava",
  title: "Pursuing PhD in Computer Science · NLP Engineer",
  tagline:
    "Reasoning in multi-party, multi-threaded, long-form content.",
  email: "sddhrth.bhargava@gmail.com",
  linkedin: "https://www.linkedin.com/in/sddhrthbhargava/",
  github: "https://github.com/The-obsrvr",
  scholar: "https://scholar.google.com/citations?user=y1AJNwUAAAAJ&hl=en&authuser=1&oi=ao",
  orcid: "https://orcid.org/0000-0002-2682-8557",
};

const SHORT_BIO =
  "I am a data scientist and PhD candidate in Computer Science working at the intersection of natural language processing and computational social science. My research focuses on identifying the stances of argumentative opinions in political discourse — building models that make public debate more legible.";

const PHILOSOPHY = [
  "I believe good research and good engineering share the same discipline: state the question precisely, respect the evidence, and prefer transparent methods over clever ones.",
  "In practice, that means building models people can interrogate, documenting the assumptions, and treating language data as the human artefact it is.",
];

type Experience = {
  title: string;
  place: string;
  duration: string;
  logo?: string;
  supervisor?: string;
  link?: string;
  tasks: string[];
};

const EXPERIENCES: Experience[] = [
  {
    title: "Marie Skłodowska-Curie Doctoral Researcher, NLP",
    place: "Fondazione Bruno Kessler (EU/UKRI HYBRIDS network) — Trento, Italy",
    duration: "Sep 2023 — Sep 2026",
    supervisor: "Dr. Sara Tonelli",
    link: "https://dh.fbk.eu/",
    tasks: [
      "Built NARS and its successor POLIBRA, open-source neuro-symbolic systems that convert raw discussions into support/attack argument graphs and reason over them, using locally hosted LLMs under 30B parameters.",
      "Created and released CMV2BAS, a dataset of 384 online discussions with 24,407 argument units and 48,166 support/attack relations, using a retrieval and LLM extraction pipeline.",
      "Benchmarked fine-tuned models against prompted 12–14B LLMs (Qwen, DeepSeek, Gemma) across three corpora (1,068 conversations); the strongest LLM setup produced schema-valid output for 100% of test cases.",
      "Designed, as sole author, a retrieval-augmented Qwen3-8B pipeline for bilingual UN resolutions; placed joint 3rd of 8 teams in the ArgMining 2026 shared task.",
      "Presented research at conferences, workshops, science fairs and training schools across the HYBRIDS network.",
    ],
  },
  {
    title: "Research Assistant",
    place: "Database Systems Lab, LMU Munich — Munich, Germany",
    duration: "Sep 2020 — Oct 2021",
    tasks: [
      "Trained and benchmarked Transformer argument-strength models (PyTorch Lightning, multi-GPU, Ray Tune, MLflow).",
      "Co-authored a paper on argument mining in peer reviews, published at AAAI 2021.",
    ],
  },
  {
    title: "Data Science Intern",
    place: "Siemens Advanta Consulting — Munich, Germany",
    duration: "Nov 2020 — May 2021",
    tasks: [
      "Built a reinforcement-learning agent (PyTorch, Gym) for low-supply reordering, weighing season, storage and cost.",
    ],
  },
];

// Older roles go here. The "Load more" button only appears when this list has entries.
const MORE_EXPERIENCES: Experience[] = [];

type Project = {
  id: string;
  title: string;
  image: string;
  summary: string;
  duration: string;
  features: string[];
  scope: string;
  repo?: string;
};

const PROJECTS: Project[] = [
  {
    id: "polibra",
    title: "POLIBRA",
    image: project01,
    summary:
      "Open-source framework that turns raw discussions into graphs of supporting and attacking arguments, then reasons over them.",
    duration: "2024 — 2026",
    features: [
      "Neural stage: segmentation, retrieval of candidate pairs and LLM-based relation prediction",
      "Symbolic stage: argument strength scoring and propagation through the graph",
      "Runs on locally hosted LLMs under 30B parameters",
    ],
    scope: "Python, Docker, Ollama. MIT licence. Successor to NARS (EKAW 2026).",
    repo: "https://github.com/The-obsrvr/POLIBRA",
  },
  {
    id: "hybridarguer",
    title: "HybridArguer",
    image: project02,
    summary:
      "Retrieval-augmented LLM pipeline that reconstructs the argument structure of long, bilingual UN resolutions.",
    duration: "2026",
    features: [
      "Paragraph classification, multi-label tagging and relation prediction",
      "Embedding-based retrieval to narrow the candidates given to the LLM",
      "Iterative prompting of Qwen3-8B for more consistent output",
    ],
    scope: "Sole-author system. Joint 3rd of 8 teams in the ArgMining 2026 shared task.",
    repo: "https://github.com/The-obsrvr/ArgStructurePredictionInUNResol",
  },
  {
    id: "cmv2bas",
    title: "CMV2BAS Data Pipeline",
    image: project03,
    summary:
      "End-to-end pipeline that converts ChangeMyView discussions into bipolar argument structures.",
    duration: "2026",
    features: [
      "384 discussions with 24,407 argument units",
      "48,166 support and attack relations",
      "Thread selection, cleaning and pseudonymised users",
    ],
    scope: "Dataset and code, built on the Webis ChangeMyView 2020 corpus. CC BY 4.0.",
    repo: "https://github.com/The-obsrvr/CMV-BAS-Data-Pipeline",
  },
];

type Research = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  summary: string;
  link?: string;
};

const RESEARCH: Research[] = [
  {
    title:
      "Have You Been Convinced? A Neuro-symbolic Argumentation Reasoning Approach to Detecting Persuasiveness in ChangeMyView Discussions",
    authors: "S. Bhargava, S. Tonelli, P. Martín-Rodilla",
    venue: "EKAW",
    year: "2026",
    summary:
      "Introduces NARS, which builds argument graphs from online discussions and reasons over them to detect whether someone changed their view.",
    link: "https://doi.org/10.1007/978-3-032-41614-8_15",
  },
  {
    title:
      "Argument Structure Prediction in Online Conversations: A Comparative Study of Modeling Paradigms and Task Architectures",
    authors: "S. Bhargava, S. Tonelli, P. Martín-Rodilla, J. Parapar",
    venue: "CMNA",
    year: "2026",
    summary:
      "Compares fine-tuned models with prompted LLMs on three dialogue corpora, and finds that identifying relations between arguments is the main bottleneck.",
    link: "https://arxiv.org/abs/2609.39225",
  },
  {
    title:
      "HybridArguer at UZH Shared Task 2026: Argument Structure Modeling in Bilingual UN Resolutions with Retrieval-Augmented and Iterative LLM Reasoning",
    authors: "S. Bhargava",
    venue: "ArgMining Workshop at ACL",
    year: "2026",
    summary:
      "Describes a shared-task system that combines retrieval with iterative prompting of an open 8B-parameter LLM.",
    link: "https://aclanthology.org/2026.argmining-1.17/",
  },
  {
    title: "Towards a Holistic View on Argument Quality Prediction",
    authors:
      "M. Fromm, M. Berrendorf, J. Reiml, I. Mayerhofer, S. Bhargava, E. Faerman, T. Seidl",
    venue: "arXiv preprint",
    year: "2022",
    summary:
      "Examines how well argument quality models generalise across domains and how they relate to other argument mining tasks.",
    link: "https://arxiv.org/abs/2205.09803",
  },
  {
    title: "Argument Mining Driven Analysis of Peer-Reviews",
    authors: "M. Fromm, E. Faerman, M. Berrendorf, S. Bhargava, et al.",
    venue: "AAAI",
    year: "2021",
    summary:
      "Applies argument mining to scientific peer reviews to find the passages that matter most for the publication decision.",
    link: "https://ojs.aaai.org/index.php/AAAI/article/view/16607",
  },
];

const EDUCATION: Array<{
  degree: string;
  place: string;
  year: string;
  courses?: string[];
  notes?: string;
}> = [
  {
    degree: "PhD, Computer Science (NLP)",
    place: "Universidade da Coruña, hosted at Fondazione Bruno Kessler",
    year: "2023 — expected 2027",
    notes: "Thesis: Identifying the Stance of Argumentative Opinions in Political Discourse.",
  },
  {
    degree: "MSc, Data Science (Elite Programme)",
    place: "Ludwig-Maximilians-Universität (LMU) München",
    year: "2019 — 2022",
    notes: "Thesis: Generalization in Diversity-Aware Argument Strength Models.",
  },
  {
    degree: "BTech, Computer Science & Engineering",
    place: "Vellore Institute of Technology",
    year: "2015 — 2019",
  },
];

const TECH_SKILLS = [
  "Python", "SQL", "C++", "Bash", "PyTorch", "PyTorch Lightning",
  "Hugging Face", "scikit-learn", "LLMs / RAG", "Argument mining",
  "Ollama", "Docker", "Git", "MLflow", "Ray Tune", "LaTeX",
];

const SOFT_SKILLS = [
  "Research communication", "Cross-disciplinary collaboration",
  "Scientific writing", "Public speaking",
];

const VOLUNTEER = [
  "Reviewer and Editor, Online Handbook of Argumentation for AI (OHAAI)",
];

type NewsTag = "Achievement" | "Communication" | "Dissemination" | "Exploitation";

const NEWS_TAG_STYLES: Record<NewsTag, string> = {
  Achievement: "border-accent/60 text-accent bg-accent/10",
  Communication: "border-sky-400/60 text-sky-300 bg-sky-400/10",
  Dissemination: "border-emerald-400/60 text-emerald-300 bg-emerald-400/10",
  Exploitation: "border-fuchsia-400/60 text-fuchsia-300 bg-fuchsia-400/10",
};

const NEWS: Array<{ date: string; title: string; tags: NewsTag[] }> = [
  {
    date: "OCT 2026",
    title: "Preprint of our EKAW 2026 paper on detecting persuasiveness is on arXiv.",
    tags: ["Dissemination"],
  },
  {
    date: "SEP 2026",
    title: "Preprint of our CMNA 2026 paper on argument structure prediction is on arXiv.",
    tags: ["Dissemination"],
  },
  {
    date: "JUL 2026",
    title: "HybridArguer published at the ArgMining workshop at ACL 2026, placing joint 3rd of 8 teams in the shared task.",
    tags: ["Achievement", "Dissemination"],
  },
];

/* Resume downloads — drop the matching PDFs in /public/resume/ */
const RESUME_OPTIONS: { label: string; file: string; description: string }[] = [
  { label: "1-page CV", file: "/resume/resume-1page.pdf", description: "Concise summary" },
  // { label: "2-page CV", file: "/resume/resume-2page.pdf", description: "Professional detail" },
  // { label: "Academic CV", file: "/resume/resume-academic.pdf", description: "Full academic record" },
];

/* ----------------------------- COMPONENT ----------------------------- */

function Index() {
  const activeId = useScrollSpy(SECTIONS.map((s) => s.id));
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent selection:text-background">
      <Header activeId={activeId} scrolled={scrolled} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Research />
        <Skills />
        <News />
      </main>
      <Contact />
    </div>
  );
}

function Header({ activeId, scrolled }: { activeId: string; scrolled: boolean }) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-border bg-background/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
      aria-label="Primary"
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <div className="flex gap-3 sm:gap-6 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-medium overflow-x-auto no-scrollbar">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={(e) => handleClick(e, s.id)}
              className={`whitespace-nowrap transition-colors ${
                activeId === s.id ? "text-accent" : "text-foreground hover:text-accent"
              }`}
              aria-current={activeId === s.id ? "true" : undefined}
            >
              {s.label}
            </a>
          ))}
        </div>
        <ResumeMenu />
      </div>
    </nav>
  );
}

function ResumeMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 border border-border/70 hover:border-accent hover:text-accent transition-colors px-3 py-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-medium"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        Resume
        <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true" className={`transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-64 border border-border bg-background/95 backdrop-blur-md shadow-lg"
        >
          {RESUME_OPTIONS.map((o) => (
            <a
              key={o.file}
              href={o.file}
              download
              role="menuitem"
              onClick={() => setOpen(false)}
              className="block px-4 py-3 border-b border-border/50 last:border-b-0 hover:bg-accent/10 hover:text-accent transition-colors"
            >
              <div className="text-[11px] uppercase tracking-[0.18em] font-medium">{o.label}</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">{o.description}</div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Customizable background image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          width={1920}
          height={1280}
          className="w-full h-full object-cover opacity-70"
        />
        {/* Subtle fade under the top navbar so links stay legible */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-background/70 to-transparent" />
        {/* Fade the image out around the middle of the portrait, keep the lower half clean */}
        <div className="absolute inset-x-0 top-1/2 bottom-0 bg-gradient-to-b from-background/40 via-background to-background" />
      </div>

      <div className="relative w-full max-w-6xl mx-auto px-6 py-32 grid md:grid-cols-[auto_1fr] gap-10 md:gap-14 items-center">
        <div className="animate-reveal [animation-delay:100ms]">
          <div className="relative w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden ring-1 ring-foreground/20 shadow-2xl">
            <img
              src={portraitImg}
              alt={`Portrait of ${PROFILE.fullName}`}
              width={512}
              height={512}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-display italic leading-[0.95] text-balance animate-reveal [animation-delay:250ms]">
            {PROFILE.fullName}
          </h1>
          <p className="font-mono text-sm font-medium text-foreground uppercase tracking-widest [text-shadow:0_1px_8px_rgba(0,0,0,0.9)] animate-reveal [animation-delay:350ms]">
            {PROFILE.title}
          </p>
          <p className="text-lg md:text-xl text-foreground/90 text-pretty [text-shadow:0_1px_8px_rgba(0,0,0,0.9)] animate-reveal [animation-delay:400ms]">
            {PROFILE.tagline}
          </p>
          <div className="pt-4 flex flex-wrap gap-4 animate-reveal [animation-delay:450ms]">
            {[
              { id: "experience", label: "Experience" },
              { id: "projects", label: "Projects" },
              { id: "research", label: "Research" },
            ].map((item, i) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
                  history.replaceState(null, "", `#${item.id}`);
                }}
                className={
                  i === 0
                    ? "inline-block px-6 py-3 border border-foreground hover:bg-foreground hover:text-background transition-all duration-300 text-xs uppercase tracking-widest"
                    : "inline-block px-6 py-3 border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-all duration-300 text-xs uppercase tracking-widest"
                }
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <Reveal>
      <SectionDivider index="01" label="About" />
      <section id="about" className="pt-16 pb-32 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[1fr_1.4fr] gap-16 items-start">
          <div>
            <h2 className="text-4xl font-display italic mb-6">About</h2>
          </div>
          <div className="space-y-10">
            <p className="text-lg leading-relaxed text-pretty">{SHORT_BIO}</p>
            <div>
              <h3 className="text-2xl font-display italic mb-4">My Philosophy</h3>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed text-pretty">
                {PHILOSOPHY.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

function SectionDivider({ index, label }: { index: string; label: string }) {
  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="flex items-center gap-6 pt-10 border-t border-foreground/25">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
          {index}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          {label}
        </span>
        <span className="flex-1 h-px bg-border" />
      </div>
    </div>
  );
}

function SectionHeader({
  eyebrow, title, link, linkLabel,
}: { eyebrow?: string; title: string; link?: string; linkLabel?: string }) {
  return (
    <div className="flex flex-wrap justify-between items-end gap-4 mb-12">
      <div>
        {eyebrow && (
          <p className="font-mono text-[10px] uppercase tracking-widest text-accent mb-2">
            {eyebrow}
          </p>
        )}
        <h2 className="text-4xl font-display italic">{title}</h2>
      </div>
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors"
        >
          {linkLabel} ↗
        </a>
      )}
    </div>
  );
}

function Experience() {
  const [showMore, setShowMore] = useState(false);
  return (
    <Reveal>
      <SectionDivider index="02" label="Experience" />
      <section id="experience" className="pt-16 pb-32 px-6 max-w-6xl mx-auto">
        <SectionHeader
          title="Experience"
          link={PROFILE.linkedin}
          linkLabel="LinkedIn"
        />
        <div className="divide-y divide-border">
          {EXPERIENCES.map((e) => (
            <ExperienceCard key={e.title + e.place} e={e} />
          ))}
          {showMore &&
            MORE_EXPERIENCES.map((e) => (
              <ExperienceCard key={e.title + e.place} e={e} />
            ))}
        </div>
        {MORE_EXPERIENCES.length > 0 && (
          <div className="mt-10 flex justify-center">
            <LoadMoreButton
              open={showMore}
              onClick={() => setShowMore((v) => !v)}
              labelOpen="Show less"
              labelClosed={`Load more experience (${MORE_EXPERIENCES.length})`}
            />
          </div>
        )}
      </section>
    </Reveal>
  );
}

function ExperienceCard({ e }: { e: Experience }) {
  return (
    <article className="py-8 grid md:grid-cols-[200px_1fr] gap-6">
      <div className="space-y-1">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {e.duration}
        </p>
        {e.supervisor && (
          <p className="text-xs text-muted-foreground">Supervisor: {e.supervisor}</p>
        )}
        {e.link && (
          <a href={e.link} className="text-xs text-accent hover:underline" target="_blank" rel="noreferrer">
            Link ↗
          </a>
        )}
      </div>
      <div>
        <div className="flex items-center gap-3 mb-1">
          {e.logo && (
            <img src={e.logo} alt="" width={32} height={32} className="w-8 h-8 rounded-sm object-cover" />
          )}
          <h3 className="text-xl">{e.title}</h3>
        </div>
        <p className="text-muted-foreground mb-4">{e.place}</p>
        <ul className="space-y-1.5 text-sm text-muted-foreground list-disc pl-5">
          {e.tasks.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </article>
  );
}

function LoadMoreButton({
  open, onClick, labelOpen, labelClosed,
}: { open: boolean; onClick: () => void; labelOpen: string; labelClosed: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      className="px-6 py-3 border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-all duration-300 text-xs uppercase tracking-widest font-mono"
    >
      {open ? `− ${labelOpen}` : `+ ${labelClosed}`}
    </button>
  );
}


function Projects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const LIMIT = 3;
  const visible = showAll ? PROJECTS : PROJECTS.slice(0, LIMIT);
  const hidden = Math.max(0, PROJECTS.length - LIMIT);
  return (
    <Reveal>
      <SectionDivider index="03" label="Projects" />
      <section id="projects" className="pt-16 pb-32 px-6 max-w-6xl mx-auto">
        <SectionHeader
          title="Projects"
          link={PROFILE.github}
          linkLabel="GitHub"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visible.map((p) => {
            const open = openId === p.id;
            return (
              <div key={p.id} className="group relative space-y-4">
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : p.id)}
                  aria-expanded={open}
                  aria-controls={`${p.id}-detail`}
                  className="block w-full text-left cursor-pointer"
                >
                  <div className="aspect-square overflow-hidden ring-1 ring-foreground/5">
                    <img
                      src={p.image}
                      alt={p.title}
                      width={1024}
                      height={1024}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex justify-between items-start mt-4">
                    <div>
                      <h3 className="text-sm uppercase tracking-widest">{p.title}</h3>
                      <p className="text-xs text-muted-foreground">{p.duration}</p>
                    </div>
                    <span className="text-accent font-mono text-[10px]">
                      {open ? "− Close" : "→ Details"}
                    </span>
                  </div>
                </button>
                <div
                  id={`${p.id}-detail`}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pt-2 space-y-3 text-sm text-muted-foreground leading-relaxed">
                      <p>{p.summary}</p>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-accent mb-1">
                          Key features
                        </p>
                        <ul className="list-disc pl-5 space-y-0.5">
                          {p.features.map((f) => <li key={f}>{f}</li>)}
                        </ul>
                      </div>
                      <p>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-accent">Scope: </span>
                        {p.scope}
                      </p>
                      {p.repo && (
                        <a href={p.repo} target="_blank" rel="noreferrer" className="text-accent hover:underline text-xs uppercase tracking-widest">
                          Repository ↗
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {hidden > 0 && (
          <div className="mt-12 flex justify-center">
            <LoadMoreButton
              open={showAll}
              onClick={() => setShowAll((v) => !v)}
              labelOpen="Show fewer projects"
              labelClosed={`Load more projects (${hidden})`}
            />
          </div>
        )}
      </section>
    </Reveal>
  );
}

function Research() {
  const [showAll, setShowAll] = useState(false);
  const LIMIT = 6;
  const visible = showAll ? RESEARCH : RESEARCH.slice(0, LIMIT);
  const hidden = Math.max(0, RESEARCH.length - LIMIT);
  return (
    <Reveal>
      <SectionDivider index="04" label="Research" />
      <section id="research" className="pt-16 pb-32 px-6 max-w-6xl mx-auto">
        <SectionHeader title="Research" />
        <div className="flex flex-wrap gap-6 mb-10 -mt-6">
          <a href={PROFILE.scholar} target="_blank" rel="noreferrer" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors">
            Google Scholar ↗
          </a>
          <a href={PROFILE.orcid} target="_blank" rel="noreferrer" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors">
            ORCID ↗
          </a>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {visible.map((r) => (
            <article key={r.title} className="border border-border p-6 hover:border-accent/60 transition-colors">
              <p className="font-mono text-[10px] uppercase tracking-widest text-accent mb-2">
                {r.venue} · {r.year}
              </p>
              <h3 className="text-lg mb-2 leading-snug">{r.title}</h3>
              <p className="text-xs text-muted-foreground mb-3 italic">{r.authors}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{r.summary}</p>
              {r.link && (
                <a href={r.link} target="_blank" rel="noreferrer" className="mt-4 inline-block text-accent hover:underline text-xs uppercase tracking-widest">
                  Read ↗
                </a>
              )}
            </article>
          ))}
        </div>
        {hidden > 0 && (
          <div className="mt-12 flex justify-center">
            <LoadMoreButton
              open={showAll}
              onClick={() => setShowAll((v) => !v)}
              labelOpen="Show fewer publications"
              labelClosed={`Load more research (${hidden})`}
            />
          </div>
        )}
      </section>
    </Reveal>
  );
}


function Skills() {
  return (
    <Reveal>
      <SectionDivider index="05" label="Skills & Qualifications" />
      <section id="skills" className="pt-16 pb-32 px-6 max-w-6xl mx-auto">
        <SectionHeader title="Skills & Qualifications" />
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
          <SkillBlock title="Education">
            <ul className="space-y-5">
              {EDUCATION.map((e) => (
                <li key={e.degree} className="space-y-1">
                  <p className="text-base font-medium">{e.degree}</p>
                  <p className="text-xs text-muted-foreground">{e.place} · {e.year}</p>
                  {e.notes && (
                    <p className="text-sm text-muted-foreground italic pt-1">{e.notes}</p>
                  )}
                  {e.courses && e.courses.length > 0 && (
                    <p className="text-xs text-muted-foreground pt-1">
                      <span className="font-mono uppercase tracking-widest text-[10px] text-accent mr-2">Key courses</span>
                      {e.courses.join(" · ")}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </SkillBlock>
          <SkillBlock title="Technical Skills">
            <div className="flex flex-wrap gap-2">
              {TECH_SKILLS.map((s) => (
                <span key={s} className="px-3 py-1 border border-border text-xs">{s}</span>
              ))}
            </div>
          </SkillBlock>
          <SkillBlock title="Soft Skills">
            <div className="flex flex-wrap gap-2">
              {SOFT_SKILLS.map((s) => (
                <span key={s} className="px-3 py-1 border border-border text-xs">{s}</span>
              ))}
            </div>
          </SkillBlock>
          <SkillBlock title="Volunteer Work">
            <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
              {VOLUNTEER.map((v) => <li key={v}>{v}</li>)}
            </ul>
          </SkillBlock>
        </div>
      </section>
    </Reveal>
  );
}

function SkillBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-display text-2xl italic mb-5 pb-2 border-b border-border">
        {title}
      </h3>
      {children}
    </div>
  );
}


function News() {
  return (
    <Reveal>
      <SectionDivider index="06" label="News" />
      <section id="news" className="pt-16 pb-32 px-6 max-w-6xl mx-auto">
        <SectionHeader title="News" eyebrow="Talks · Dissemination · Achievements" />
        <div className={`divide-y divide-border border-y border-border ${NEWS.length > 5 ? "max-h-[560px] overflow-y-auto pr-2" : ""}`}>
          {NEWS.map((n) => (
            <div key={n.title} className="py-6 flex flex-col md:flex-row md:items-baseline gap-3 md:gap-8">
              <span className="font-mono text-[10px] text-muted-foreground md:w-24 uppercase tracking-widest shrink-0">
                {n.date}
              </span>
              <div className="flex-1 space-y-2">
                <p className="text-lg">{n.title}</p>
                {n.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {n.tags.map((t) => (
                      <span
                        key={t}
                        className={`px-2 py-0.5 border text-[10px] font-mono uppercase tracking-widest ${NEWS_TAG_STYLES[t]}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </Reveal>
  );
}

function Contact() {
  return (
    <footer
      id="contact"
      className="py-32 px-6 border-t-2 border-accent/60 bg-foreground text-background"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex items-center gap-6 pb-6 border-b border-background/20">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">07</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-background/60">Contact</span>
          <span className="flex-1 h-px bg-background/20" />
        </div>
        <div className="space-y-8">
          <h2 className="text-5xl font-display italic">Get in touch.</h2>
          <p className="text-background/70 max-w-md">
            Open to Applied Scientist, NLP Engineer and Data Scientist roles in Europe. Also happy to hear about research collaborations, guest lectures, reviewing invitations, and conversations about NLP for political discourse.
          </p>
          <div className="space-y-2">
            <p className="text-2xl">{PROFILE.fullName}</p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-xl underline decoration-accent underline-offset-8 block break-all"
            >
              {PROFILE.email}
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-6 items-start">
          <div className="flex flex-wrap gap-6 font-mono text-xs uppercase tracking-widest">
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">LinkedIn</a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">GitHub</a>
            <a href={PROFILE.scholar} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">Scholar</a>
            <a href={PROFILE.orcid} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">ORCID</a>
          </div>
          <p className="font-mono text-[10px] text-background/40 mt-8">
            © {new Date().getFullYear()} {PROFILE.fullName.toUpperCase()}. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>

    </footer>
  );
}

/* ------------------------------ utilities ------------------------------ */

function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            obs.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: "opacity 800ms cubic-bezier(0.32,0.72,0,1), transform 800ms cubic-bezier(0.32,0.72,0,1)",
      }}
    >
      {children}
    </div>
  );
}

function useScrollSpy(ids: string[]): string {
  const [active, setActive] = useState<string>(ids[0] ?? "");
  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    elements.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids]);
  return active;
}