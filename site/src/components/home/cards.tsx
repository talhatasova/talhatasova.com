/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import { MunichSkyline } from "@/components/home/munich-skyline";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA, type Project, type RoleId, type Work } from "@/data/resume";
import { cn } from "@/lib/utils";
import { MapPinIcon } from "lucide-react";
import Link from "next/link";

export type Fits = (roles: readonly RoleId[]) => boolean;

const tag = "rounded-full bg-muted px-2 py-0.5 text-[11px] whitespace-nowrap text-foreground/75";

function Card({
  title, count, action, delay, className, scrollLabel, children,
}: {
  title: string; count?: string; action?: React.ReactNode; delay: number;
  className?: string; scrollLabel?: string; children: React.ReactNode;
}) {
  return (
    <BlurFade delay={delay} className={cn("flex min-h-0 flex-col rounded-[20px] border bg-card", className)}>
      <div className="flex flex-none items-baseline gap-2 px-5 pt-3.5 pb-1.5">
        <h2 className="text-[15px] font-semibold">{title}</h2>
        {count && <span className="text-xs text-muted-foreground">{count}</span>}
        {action && <div className="ml-auto text-[13px] text-brand hover:underline">{action}</div>}
      </div>
      {scrollLabel ? (
        <div tabIndex={0} aria-label={scrollLabel} className="min-h-0 fit:overflow-y-auto rounded-b-[20px] [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-brand">
          {children}
        </div>
      ) : children}
    </BlurFade>
  );
}

function Mark({ mark, color, logoUrl, small }: { mark: string; color: string; logoUrl?: string; small?: boolean }) {
  const size = small ? "size-6 rounded-lg text-[10px]" : "size-8 rounded-[10px] text-xs";
  if (logoUrl) return <img src={logoUrl} alt="" className={cn(size, "flex-none border object-contain bg-white")} />;
  return (
    <span aria-hidden="true" style={{ backgroundColor: color }} className={cn(size, "grid flex-none place-items-center font-bold text-white")}>
      {mark}
    </span>
  );
}

export function ProfileCard({ className }: { className?: string }) {
  return (
    <BlurFade delay={0.04} className={cn("flex flex-none flex-col overflow-hidden rounded-[20px] border bg-card", className)}>
      <div className="relative h-[92px] flex-none overflow-hidden fit:h-[clamp(92px,22vh,190px)] bg-[linear-gradient(var(--sky-from),var(--sky-via)_70%,var(--sky-to))]">
        <MunichSkyline />
        <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-card/90 px-2.5 py-1 text-xs font-semibold">
          <MapPinIcon aria-hidden="true" className="size-3 text-brand" />
          {DATA.location}, {DATA.country}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 px-[18px] pb-[18px]">
        <Avatar className="relative -mt-8 size-16 border-[3px] border-card bg-muted">
          {DATA.avatarUrl && <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />}
          <AvatarFallback>{DATA.initials}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-xl font-bold tracking-tight">{DATA.name}</h1>
          <p className="text-muted-foreground">
            {DATA.headline} · {DATA.languages}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-success-border bg-success-bg px-3 py-1 text-[13px] text-success-fg">
          <span aria-hidden="true" className="size-[7px] rounded-full bg-success" />
          {DATA.availability}
        </span>
        <p className="text-[13px] leading-relaxed text-foreground/80">{DATA.summary}</p>
        <div className="mt-auto flex flex-wrap gap-2">
          <Link href="/cv/" className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground transition-opacity hover:opacity-90">
            View CV
          </Link>
          <a href={`mailto:${DATA.contact.email}`} className="rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted">
            Email me
          </a>
        </div>
      </div>
    </BlurFade>
  );
}

function ExperienceItem({ w, full }: { w: Work; full: boolean }) {
  const period = <span className="font-mono text-xs whitespace-nowrap text-muted-foreground">{w.start === w.end ? w.start : `${w.start} → ${w.end}`}</span>;
  if (!full) {
    return (
      <li className="flex items-center gap-3 border-t py-[7px] opacity-50">
        <Mark mark={w.mark} color={w.color} logoUrl={w.logoUrl} small />
        <span className="min-w-0 flex-1 truncate text-[13px] font-medium">{w.title} · {w.company}</span>
        {period}
      </li>
    );
  }
  return (
    <li className="flex gap-3 border-t py-2">
      <Mark mark={w.mark} color={w.color} logoUrl={w.logoUrl} />
      <div className="min-w-0 flex-1">
        <div className="flex justify-between gap-3"><b className="font-semibold">{w.title} · {w.company}</b>{period}</div>
        <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-muted-foreground">{w.description}</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">{w.tags.map((t) => <span key={t} className={cn(tag, "font-mono")}>{t}</span>)}</div>
      </div>
    </li>
  );
}

export function ExperienceCard({ fits, all, className }: { fits: Fits; all: boolean; className?: string }) {
  const n = DATA.work.filter((w) => fits(w.roles)).length;
  return (
    <Card
      title="Experience"
      count={all ? `${DATA.work.length} roles` : `${n} of ${DATA.work.length} relevant`}
      action={<Link href="/cv/">Full CV ›</Link>}
      delay={0.08}
      scrollLabel="Experience list"
      className={className}
    >
      <ul className="px-5 pb-0.5">
        {DATA.work.map((w) => <ExperienceItem key={w.company + w.title} w={w} full={fits(w.roles)} />)}
      </ul>
    </Card>
  );
}

export function SkillsCard({ fits, all, className }: { fits: Fits; all: boolean; className?: string }) {
  const n = DATA.skills.filter((s) => fits(s.roles)).length;
  return (
    <Card title="Skills" count={all ? undefined : `${n} of ${DATA.skills.length}`} delay={0.12} className={className}>
      <ul className="flex flex-wrap gap-1.5 px-4 pb-3.5">
        {DATA.skills.map(({ name, icon: Icon, roles }) => (
          <li key={name} className={cn("flex items-center gap-1.5 rounded-full border border-border/60 py-1 pr-2.5 pl-1.5 text-xs font-medium transition-[opacity,border-color] hover:border-border", !fits(roles) && "opacity-40")}>
            <Icon className="size-4 flex-none rounded-sm dark:bg-white dark:p-px" />
            {name}
          </li>
        ))}
      </ul>
    </Card>
  );
}

function Thumb({ p, small }: { p: Project; small?: boolean }) {
  return (
    <span className={cn("relative flex-none", small ? "size-8 text-[10px]" : "size-[52px] text-[13px]")}>
      {"image" in p.thumb ? (
        <img src={p.thumb.image} alt="" className="size-full rounded-xl object-cover" />
      ) : (
        <span
          aria-hidden="true"
          style={{ backgroundImage: `linear-gradient(135deg, ${p.thumb.from}, ${p.thumb.to})`, color: p.thumb.fg ?? "#fff" }}
          className="grid size-full place-items-center rounded-xl font-mono font-semibold"
        >
          {p.thumb.glyph}
        </span>
      )}
      {p.live && <span title="Live" className="absolute -top-[3px] -right-[3px] size-2.5 rounded-full border-2 border-card bg-success" />}
    </span>
  );
}

export function ProjectsCard({ fits, all, className }: { fits: Fits; all: boolean; className?: string }) {
  const n = DATA.projects.filter((p) => fits(p.roles)).length;
  return (
    <Card
      title="Projects"
      count={all ? `${DATA.projects.length}` : `${n} of ${DATA.projects.length} relevant`}
      delay={0.16}
      scrollLabel="Projects list"
      className={className}
    >
      <ul className="px-2.5 pb-2.5">
          {DATA.projects.map((p) => {
            const external = p.href.startsWith("http");
            const full = fits(p.roles);
            return (
              <li key={p.title}>
                <a
                  href={p.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className={cn("flex items-center gap-3 rounded-2xl px-2.5 transition-colors hover:bg-muted", full ? "py-[9px]" : "py-[5px] opacity-50 hover:opacity-100")}
                >
                  <Thumb p={p} small={!full} />
                  {full ? (
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="font-semibold">{p.title}</span>
                    <span className="line-clamp-2 text-xs leading-snug text-muted-foreground">{p.description}</span>
                    <span className="flex flex-wrap gap-1">{p.tags.map((t) => <span key={t} className={cn(tag, "font-mono text-[10px]")}>{t}</span>)}</span>
                  </span>
                  ) : (
                    <span className="min-w-0 flex-1 truncate text-[13px] font-medium">{p.title}</span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
    </Card>
  );
}

export function EducationCard({ fits, all, className }: { fits: Fits; all: boolean; className?: string }) {
  return (
    <Card title={all ? "Education & courses" : "Education & relevant courses"} delay={0.2} scrollLabel="Education list" className={className}>
      <ul className="px-5 pb-1">
        {DATA.education.map((s) => {
          const courses = s.courses.filter((c) => fits(c.roles));
          return (
            <li key={s.school + s.degree} className="flex gap-3 border-t py-2.5">
              <Mark mark={s.mark} color={s.color} logoUrl={s.logoUrl} />
              <div className="min-w-0 flex-1">
                <b className="font-semibold">{s.school}</b>
                <p className="text-xs text-muted-foreground">{s.degree} · <span className="font-mono">{s.start} → {s.end}</span></p>
                {courses.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5">{courses.map((c) => <span key={c.name} className={tag}>{c.name}</span>)}</div>
                )}
              </div>
            </li>
          );
        })}
        {DATA.certifications.map((c) => (
          <li key={c.name} className="flex items-center gap-3 border-t py-2.5">
            <Mark mark={c.mark} color={c.color} logoUrl={c.logoUrl} />
            <div className="min-w-0">
              <b className="text-[13px] font-semibold">{c.name}</b>
              <p className="text-xs text-muted-foreground">{c.issuer} · <span className="font-mono">{c.year}</span></p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
