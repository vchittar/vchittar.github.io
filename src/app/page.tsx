import Link from "next/link";
import { GitHubIcon, LinkedInIcon, SiteFooter, SiteHeader, Tags } from "@/components/chrome";
import { featured, profile, skills, type Project } from "@/data/site";

function SectionHeading({ id, index, title }: { id: string; index: string; title: string }) {
  return (
    <h2 id={id} className="mb-8 flex items-center gap-3 text-2xl font-semibold text-white">
      <span className="font-mono text-base text-accent">{index}.</span>
      {title}
      <span className="ml-2 h-px flex-1 bg-neutral-800" />
    </h2>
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
      <div className="mt-auto space-y-5">
        <Tags items={p.stack} />
        {p.post && (
          <Link
            href={p.post}
            className="inline-flex items-center gap-1 font-mono text-sm text-accent hover:underline"
          >
            Read the write-up <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />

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

      <SiteFooter />
    </>
  );
}
