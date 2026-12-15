import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader, Tags } from "@/components/chrome";
import { ApplyDiagram, Figure, RuleLoopDiagram, SystemDiagram } from "@/components/diagrams/reconcile";

export const metadata: Metadata = {
  title: "reconcile-comics: letting an AI help run my comics library | Vishnu Chittari",
  description:
    "How I built an AI-assisted automation layer with Claude Code that reclaimed 55 GB from my self-hosted comics library without losing a single story.",
};

const stats = [
  { value: "55 GB", label: "reclaimed from 524 duplicate files" },
  { value: "538", label: "tests across 52 suites" },
  { value: "8", label: "scheduled read-only jobs" },
  { value: "531", label: "commits in the first month" },
];

const pipeline = [
  {
    step: "Nightly",
    title: "Reconcile",
    body: "The reconciler walks the library and matches every single issue and TPB against the omnibus editions I own, using GCD, ComicVine and Metron reprint data.",
  },
  {
    step: "Weekly",
    title: "Report",
    body: "Candidates land in one report: clean singles, clean TPBs, and anything flagged for review, with the gigabytes at stake and the reading lists each removal would touch.",
  },
  {
    step: "Me",
    title: "Approve",
    body: "I read the report and approve specific candidate IDs. Nothing is deleted without an approval that names that exact item.",
  },
  {
    step: "Guarded",
    title: "Apply",
    body: "Live re-check → snapshot → mark the issue in CLU so it is never re-downloaded → repoint Komga reading lists → delete → post-check. Any failure rolls back.",
  },
];

const incidents = [
  {
    what: "The wrong “52”",
    happened:
      "The Grand Comics Database indexes foreign printings under the same names and years as the English ones. A Panini Brasil record got mistaken for DC's 52 trade paperbacks, which produced a false “these TPBs hold unique stories” blocker.",
    guard:
      "An English-only rule enforced in the matching code itself, with a test built around that exact Panini case. Every query now filters on language.",
  },
  {
    what: "A rename batch that had to be reverted",
    happened:
      "A batch rename touched 75 files, and 70 of them had to be rolled back because CLU's catalog didn't list the issue numbers they were being renamed to.",
    guard:
      "The batch tool now refuses up front any issue number CLU doesn't recognise, before a single file moves.",
  },
  {
    what: "“database is locked”",
    happened:
      "During one weekly apply, 6 of 10 removals hit a locked CLU database mid-operation.",
    guard:
      "All six rolled back cleanly, which was the safety design working as intended. Lock-retry logic and a dedicated test followed.",
  },
  {
    what: "A token that leaked into git",
    happened:
      "The daily audit exported a read-only token for its whole final step. Git picked it up as its credential, and the dashboard push failed with a 403.",
    guard:
      "The token is now passed only to the one command that needs it, with a regression test.",
  },
  {
    what: "The reconciler outgrew its timeout",
    happened:
      "As the library grew, the live re-check took more than 30 minutes, and two applies timed out.",
    guard:
      "Both failed closed and deleted nothing. The timeout became configurable and was raised to 90 minutes.",
  },
];

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 mt-14 text-2xl font-semibold text-white">{children}</h2>;
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mb-5 leading-relaxed">{children}</p>;
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-[0.85em] text-neutral-200">
      {children}
    </code>
  );
}

export default function ReconcileComicsPost() {
  return (
    <>
      <SiteHeader />

      <main className="mx-auto max-w-3xl px-6 py-16">
        <Link href="/#projects" className="font-mono text-sm text-neutral-500 hover:text-accent">
          ← All projects
        </Link>

        <header className="mb-12 mt-8">
          <p className="mb-3 font-mono text-sm text-accent">Project write-up · Nov–Dec 2026</p>
          <h1 className="mb-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            reconcile-comics: letting an AI help run my comics library, carefully
          </h1>
          <p className="mb-6 text-xl leading-relaxed text-neutral-400">
            How Claude Code and I built an automation layer that reclaimed 55 GB from my self-hosted
            comics library without losing a single story, and the guardrails that made it safe to
            trust.
          </p>
          <Tags items={["Python", "Claude Code", "GitHub Actions", "Komga", "SQLite", "Self-hosted"]} />
        </header>

        <section className="mb-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-4">
              <div className="text-2xl font-bold text-white">{s.value}</div>
              <div className="mt-1 text-xs leading-snug text-neutral-500">{s.label}</div>
            </div>
          ))}
        </section>

        <article className="text-[17px] text-neutral-300">
          <H2>The problem</H2>
          <P>
            I keep a comics library on my NAS. <strong className="text-white">Komga</strong> is the
            reader and holds my reading lists. <strong className="text-white">CLU</strong> tracks which
            issues I own and downloads new ones. Over time I collected the same stories more than
            once: first as single issues, then in a trade paperback, then again in an omnibus that
            collects everything.
          </P>
          <P>
            The duplicates were eating disk space, but deleting them by hand was risky in ways that
            aren&apos;t obvious at first:
          </P>
          <ul className="mb-5 ml-5 list-disc space-y-2 marker:text-accent">
            <li>
              Reprint data is incomplete. An omnibus may skip a backup story, so &ldquo;this issue is
              in the omnibus&rdquo; is often only <em>mostly</em> true.
            </li>
            <li>
              My reading lists point at specific files. Delete one and the list breaks or loses its
              place in the chronology.
            </li>
            <li>
              If I delete an issue CLU still considers &ldquo;wanted&rdquo;, CLU downloads it again.
            </li>
          </ul>
          <P>
            The rule I wanted enforced was simple: <strong className="text-white">never lose a comic
            story.</strong> Following it across thousands of files was not.
          </P>

          <H2>Architecture</H2>
          <P>
            Everything runs on the NAS. A self-hosted GitHub Actions runner does the scheduled work,
            because only that machine can reach Komga&apos;s database, CLU&apos;s API, the local Grand
            Comics Database and the files themselves. Results are committed back to GitHub, which is
            where Claude Code and I pick them up.
          </P>
          <Figure caption="Read-only jobs can look at everything; only the guarded tools can change anything, and only for IDs I've approved.">
            <SystemDiagram />
          </Figure>

          <H2>How I used AI</H2>
          <P>
            I built the project with Claude Code, and the AI played two roles: engineer and operator.
            Roughly half of the repo&apos;s commits are co-authored by Claude. The key design decision
            was splitting responsibilities clearly:
          </P>
          <div className="mb-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-neutral-800 p-5">
              <h3 className="mb-2 font-mono text-sm uppercase tracking-wider text-accent">Claude does</h3>
              <ul className="space-y-1.5 text-[15px] text-neutral-400">
                <li>Researches editions across GCD, ComicVine and Metron</li>
                <li>Writes the tools and the tests for them</li>
                <li>Reads the daily dashboard and summarises what needs attention</li>
                <li>Proposes removals, renames and reading-list repairs</li>
                <li>Diagnoses failed jobs and fixes known stalls</li>
              </ul>
            </div>
            <div className="rounded-xl border border-neutral-800 p-5">
              <h3 className="mb-2 font-mono text-sm uppercase tracking-wider text-accent">I do</h3>
              <ul className="space-y-1.5 text-[15px] text-neutral-400">
                <li>Write the ground rules</li>
                <li>Approve every destructive operation by its exact ID</li>
                <li>Make judgment calls on edge cases left in review</li>
                <li>Decide what to collect next</li>
              </ul>
            </div>
          </div>
          <P>
            The rules live in a Claude Code <em>skill</em> (<Code>SKILL.md</Code>), a policy document
            the AI loads whenever it works on the library. It opens with eight ground rules I wrote,
            each dated: aggregate <em>stories</em>, not bonus material; English editions only; check
            every source before concluding; exact IDs, never fuzzy names; never lose a story; verified
            means verified; reading lists keep their chronology; and automation is read-only.
          </P>
          <P>
            The most useful habit we settled into was this loop:{" "}
            <strong className="text-white">
              every new finding becomes a written rule, a tested implementation, and, where it
              applies, a daily audit check.
            </strong>{" "}
            The skill ends with a table that maps each rule to the code that enforces it and the test
            that proves it. When something went wrong, the fix wasn&apos;t &ldquo;remember not to do
            that.&rdquo; It was a guard the code could not skip.
          </P>
          <Figure caption="The loop that grew the project from one script to 74 tools and 538 tests in a month.">
            <RuleLoopDiagram />
          </Figure>

          <H2>How a removal actually happens</H2>
          <P>
            Scheduled jobs run on a self-hosted GitHub Actions runner on the NAS, since only that
            machine can reach Komga&apos;s database, CLU&apos;s API and the files themselves. They
            only <em>report</em>. They run inside a read-only sandbox, and a static scan plus a
            workflow allow-list stop them from mutating anything.
          </P>
          <ol className="mb-6 space-y-3">
            {pipeline.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-xl border border-neutral-800 p-4">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <div className="mb-1 font-semibold text-white">
                    {s.title}{" "}
                    <span className="ml-1 font-mono text-xs font-normal uppercase tracking-wider text-neutral-500">
                      {s.step}
                    </span>
                  </div>
                  <p className="text-[15px] leading-relaxed text-neutral-400">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <P>Zooming in on that last step, here is what a single approved removal goes through:</P>
          <Figure caption="Every mutation has a check in front of it and a rollback behind it. Refusals happen before anything is touched.">
            <ApplyDiagram />
          </Figure>
          <P>
            Evidence is sealed: the audit hashes both the single issue and the edition that covers it,
            and the apply step refuses to act unless those hashes are unchanged. Every operation is
            dry-run unless explicitly passed <Code>--apply</Code>, and a{" "}
            <Code>FREEZE_DESTRUCTIVE</Code> flag file stops all mutations outright. Tests run in an
            isolated harness with no network, a read-only library and dummy secrets, so they can&apos;t
            touch production.
          </P>

          <H2>The wins</H2>
          <ul className="mb-5 ml-5 list-disc space-y-2.5 marker:text-accent">
            <li>
              <strong className="text-white">55 GB reclaimed from 524 files</strong> in the first
              month, 482 of them through the weekly reconciliation. No stories lost, and reading
              lists stayed intact.
            </li>
            <li>
              <strong className="text-white">It found problems I didn&apos;t know I had.</strong> An
              ownership audit turned up 5,801 issues CLU marked as &ldquo;contained in an owned
              omnibus&rdquo; with no file and no proof. CLU would never have searched for those.
            </li>
            <li>
              <strong className="text-white">Cleanup beyond duplicates:</strong> 42 filename
              mismatches resolved, dozens of downloads filed correctly, and misfiled issues recovered.
            </li>
            <li>
              <strong className="text-white">Upstream contributions:</strong> it traced a parsing bug
              to CLU itself, and I reported it to the maintainers.
            </li>
            <li>
              <strong className="text-white">One place to look.</strong> A generated dashboard sorts
              everything into <em>Pending your decision</em>, <em>In progress</em>, <em>Watch</em>{" "}
              and <em>Clean</em>, so checking the library takes a minute instead of an evening.
            </li>
          </ul>

          <H2>What went wrong, and the guard each problem left behind</H2>
          <P>
            Plenty broke along the way. What mattered was that every failure ended in a rollback or a
            refusal rather than data loss, and each one left a permanent guard behind.
          </P>
          <div className="mb-6 space-y-4">
            {incidents.map((x) => (
              <div key={x.what} className="rounded-xl border border-neutral-800 p-5">
                <h3 className="mb-2 font-semibold text-white">{x.what}</h3>
                <p className="mb-3 text-[15px] leading-relaxed text-neutral-400">{x.happened}</p>
                <p className="text-[15px] leading-relaxed">
                  <span className="font-mono text-xs uppercase tracking-wider text-accent">Guard → </span>
                  {x.guard}
                </p>
              </div>
            ))}
          </div>

          <H2>What I learned about working with AI</H2>
          <ul className="mb-5 ml-5 list-disc space-y-2.5 marker:text-accent">
            <li>
              <strong className="text-white">Write the rules down.</strong> The AI is only as
              consistent as the policy it reads. Dated, specific rules with real examples (like the
              Panini case) worked far better than general instructions.
            </li>
            <li>
              <strong className="text-white">Read-only by default, approval by ID.</strong> Letting
              the AI research and propose freely, while every mutation needs my sign-off on an exact
              item, made it safe to hand over a lot of work.
            </li>
            <li>
              <strong className="text-white">Turn every incident into a test.</strong> 538 tests
              sounds like a lot for a hobby project, but each one is a mistake that can&apos;t happen
              twice.
            </li>
            <li>
              <strong className="text-white">Design for failure first.</strong> Snapshot, re-check
              and rollback did more for my confidence than any amount of getting it right the first
              time.
            </li>
          </ul>

          <H2>What&apos;s next</H2>
          <P>
            The next phase is acquisition: finding which collected editions would consolidate the most
            single issues I own, without gaps, and correcting those 5,801 unproven ownership marks so
            CLU searches for what&apos;s actually missing.
          </P>

          <div className="mt-14 border-t border-neutral-900 pt-8">
            <Link href="/#projects" className="font-mono text-sm text-accent hover:underline">
              ← Back to all projects
            </Link>
          </div>
        </article>
      </main>

      <SiteFooter />
    </>
  );
}
