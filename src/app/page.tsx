import { earlier, featured, profile, skills, type Project } from "@/data/site";

const nav = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function GitHubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2A10 10 0 0 0 8.84 21.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function SectionHeading({ id, index, title }: { id: string; index: string; title: string }) {
  return (
    <h2 id={id} className="mb-8 flex items-center gap-3 text-2xl font-semibold text-white">
      <span className="font-mono text-base text-accent">{index}.</span>
      {title}
      <span className="ml-2 h-px flex-1 bg-neutral-800" />
    </h2>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li
          key={t}
          className="rounded-full border border-neutral-800 px-2.5 py-0.5 font-mono text-xs text-neutral-400"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function FeaturedCard({ p }: { p: Project }) {
  return (
    <article className="flex flex-col rounded-xl border border-neutral-800 bg-neutral-900/40 p-6 transition-colors hover:border-neutral-700">
      <div className="mb-3 flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold text-white">{p.name}</h3>
        {p.private ? (
          <span className="shrink-0 rounded border border-neutral-800 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
            private repo
          </span>
        ) : p.href ? (
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-accent"
            aria-label={`${p.name} on GitHub`}
          >
            <GitHubIcon />
          </a>
        ) : null}
      </div>
      <p className="mb-4 text-neutral-300">{p.summary}</p>
      <ul className="mb-6 space-y-1.5 text-sm text-neutral-400">
        {p.details.map((d) => (
          <li key={d} className="flex gap-2">
            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
            {d}
          </li>
        ))}
      </ul>
      <div className="mt-auto">
        <Tags items={p.stack} />
      </div>
    </article>
  );
}

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-neutral-900 bg-neutral-950/80 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-mono text-sm font-bold tracking-widest text-white">
            vc<span className="text-accent">_</span>
          </a>
          <ul className="flex items-center gap-4 font-mono text-sm sm:gap-6">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-neutral-400 hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section className="flex flex-col justify-center py-24 sm:py-36">
          <p className="mb-4 font-mono text-accent">hi, my name is</p>
          <h1 className="mb-4 text-5xl font-bold tracking-tight text-white sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mb-6 text-2xl text-neutral-400 sm:text-3xl">{profile.tagline}</p>
          <p className="mb-10 max-w-xl text-lg leading-relaxed">{profile.intro}</p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-accent px-5 py-2.5 font-medium text-neutral-950 hover:bg-accent/90"
            >
              See my work
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-neutral-700 px-5 py-2.5 font-medium text-white hover:border-neutral-500"
            >
              <GitHubIcon /> GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-neutral-700 px-5 py-2.5 font-medium text-white hover:border-neutral-500"
            >
              <LinkedInIcon /> LinkedIn
            </a>
          </div>
        </section>

        {/* About */}
        <section className="py-16">
          <SectionHeading id="about" index="01" title="About" />
          <div className="grid gap-12 md:grid-cols-[3fr_2fr]">
            <div className="space-y-4 leading-relaxed">
              {profile.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="space-y-5">
              {skills.map((s) => (
                <div key={s.group}>
                  <h3 className="mb-2 font-mono text-xs uppercase tracking-wider text-neutral-500">
                    {s.group}
                  </h3>
                  <Tags items={s.items} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="py-16">
          <SectionHeading id="projects" index="02" title="Projects" />
          <div className="grid gap-6 md:grid-cols-2">
            {featured.map((p) => (
              <FeaturedCard key={p.name} p={p} />
            ))}
          </div>

          <h3 className="mb-6 mt-16 font-mono text-sm uppercase tracking-wider text-neutral-500">
            Earlier work &amp; coursework
          </h3>
          <ul className="divide-y divide-neutral-900 border-y border-neutral-900">
            {earlier.map((p) => (
              <li key={p.name}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:gap-6"
                >
                  <span className="w-48 shrink-0 font-medium text-white group-hover:text-accent">
                    {p.name}
                  </span>
                  <span className="flex-1 text-sm text-neutral-400">{p.summary}</span>
                  <span className="font-mono text-xs text-neutral-500">{p.stack.join(" · ")}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Contact */}
        <section className="py-24 text-center">
          <SectionHeading id="contact" index="03" title="Get in touch" />
          <p className="mx-auto mb-8 max-w-md text-lg">
            Want to talk about a project, a role, or anything on this page? The fastest way to reach me
            is LinkedIn.
          </p>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-accent px-6 py-3 font-mono text-accent hover:bg-accent/10"
          >
            <LinkedInIcon /> Say hello
          </a>
        </section>
      </main>

      <footer className="border-t border-neutral-900 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-sm text-neutral-500 sm:flex-row">
          <p>© {year} {profile.name}</p>
          <div className="flex gap-5">
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white">
              <GitHubIcon />
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white">
              <LinkedInIcon />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
