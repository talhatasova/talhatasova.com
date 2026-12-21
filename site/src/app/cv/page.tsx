import { PrintButton } from "@/components/cv/print-button";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "CV", description: `CV of ${DATA.name}` };

const btn = "inline-flex items-center rounded-full border bg-card px-3.5 py-2 text-[13px] font-medium transition-colors hover:bg-muted";
const h2 = "mt-6 mb-2 border-b pb-1.5 text-xs font-semibold tracking-[0.08em] text-brand uppercase";
const period = (a: string, b: string) => (a === b ? a : `${a} → ${b}`);

// HTML CV built from the same data as the home page (docs/design/home-spec.md § /cv).
export default function CvPage() {
  const social = DATA.contact.social;
  return (
    <div data-page="cv" className="min-h-dvh pb-24">
      <div data-print="hide" className="sticky top-0 z-20 border-b bg-page/90 backdrop-blur">
        <div className="mx-auto flex max-w-[860px] items-center gap-2 px-5 py-3 xl:h-[88px] xl:py-0">
          <Link href="/" className={btn}>← Back</Link>
          <span className="ml-2 hidden text-[13px] text-muted-foreground sm:inline">{DATA.name} · CV</span>
          <PrintButton className={`${btn} ml-auto`} />
          {DATA.cvPdf && (
            <a href={DATA.cvPdf} download className={`${btn} border-brand bg-brand text-brand-foreground hover:bg-brand hover:opacity-90`}>
              Download PDF
            </a>
          )}
        </div>
      </div>

      <article data-print="sheet" className="mx-auto mt-7 max-w-[820px] rounded-[20px] border bg-card p-6 text-sm shadow-[0_12px_32px_rgba(15,23,42,.06)] sm:p-14">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{DATA.name}</h1>
            <p className="mt-1 text-[15px] text-foreground/80">{DATA.headline} · {DATA.location}, {DATA.country}</p>
          </div>
          <p className="text-right font-mono text-xs leading-relaxed text-muted-foreground">
            {DATA.url.replace("https://", "")}<br />
            {social.LinkedIn.url.replace("https://www.", "")}<br />
            {social.GitHub.url.replace("https://", "")}
          </p>
        </header>

        <h2 className={h2}>Summary</h2>
        <p className="leading-relaxed text-foreground/80">{DATA.summary}</p>

        <h2 className={h2}>Experience</h2>
        {DATA.work.map((w) => (
          <div key={w.company + w.title} className="mb-3 break-inside-avoid">
            <div className="flex justify-between gap-4"><b>{w.title} · {w.company}</b><span className="font-mono text-xs text-muted-foreground">{period(w.start, w.end)}</span></div>
            <p className="mt-0.5 leading-relaxed text-foreground/80">{w.description}</p>
          </div>
        ))}

        <h2 className={h2}>Projects</h2>
        {DATA.projects.map((p) => (
          <div key={p.title} className="mb-2 break-inside-avoid">
            <b>{p.title}</b> <span className="text-foreground/80">· {p.description}</span>
          </div>
        ))}

        <div className="grid gap-x-8 sm:grid-cols-2">
          <div>
            <h2 className={h2}>Education</h2>
            {DATA.education.map((s) => (
              <div key={s.school + s.degree} className="mb-2">
                <b>{s.school}</b>
                <p className="text-muted-foreground">{s.degree} · {period(s.start, s.end)}</p>
              </div>
            ))}
            {DATA.certifications.map((c) => (
              <p key={c.name} className="text-foreground/80">{c.name} · {c.year}</p>
            ))}
          </div>
          <div>
            <h2 className={h2}>Skills</h2>
            <p className="leading-relaxed text-foreground/80">{DATA.skills.map((s) => s.name).join(" · ")}</p>
          </div>
        </div>
      </article>
    </div>
  );
}
