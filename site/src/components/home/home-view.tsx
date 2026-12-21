"use client";

import { EducationCard, ExperienceCard, ProfileCard, ProjectsCard, SkillsCard, type Fits } from "@/components/home/cards";
import VisitorCounter from "@/components/visitor-counter";
import { DATA, ROLES, type RoleId } from "@/data/resume";
import { cn } from "@/lib/utils";
import { useLayoutEffect, useState } from "react";

type Filter = RoleId | "all";
const isRole = (v: string | null): v is RoleId => ROLES.some((r) => r.id === v);

// Desktop: three flex columns. Below 1100px the columns dissolve (display: contents) and `order` sets the card flow.
const column = "contents wide:flex wide:min-h-0 wide:flex-col wide:gap-3.5";

export function HomeView() {
  const [role, setRole] = useState<Filter>("all");
  const [fromLink, setFromLink] = useState(false);

  // A job-application link like /?utm_role=data_analyst opens the page pre-filtered.
  // Layout effect so the filtered list is what paints first after hydration.
  useLayoutEffect(() => {
    const linked = new URLSearchParams(window.location.search).get("utm_role");
    if (isRole(linked)) {
      setRole(linked); // eslint-disable-line react-hooks/set-state-in-effect -- URL is only readable after hydration on a static export
      setFromLink(true);
    }
  }, []);

  const all = role === "all";
  const fits: Fits = (roles) => all || roles.includes(role as RoleId);
  const pick = (next: Filter) => { setRole(next); setFromLink(false); };
  const label = ROLES.find((r) => r.id === role)?.label;

  return (
    <div data-page="home" className="flex min-h-dvh flex-col pb-[84px] text-sm fit:h-dvh xl:pb-3">
      <div className="mx-auto flex w-full max-w-[1480px] flex-wrap items-center gap-2 px-5 pt-5 pb-3 xl:h-[88px] xl:flex-nowrap xl:py-0">
        <span className="mr-1 text-[13px] text-muted-foreground xl:sr-only">Show work for</span>
        <div role="group" aria-label="Filter by role" className="flex flex-wrap gap-1.5">
          {[{ id: "all" as const, label: "All" }, ...ROLES].map((r) => (
            <button
              key={r.id}
              type="button"
              aria-pressed={role === r.id}
              onClick={() => pick(r.id)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                role === r.id
                  ? "border-brand bg-brand text-brand-foreground"
                  : "bg-card text-foreground/80 hover:border-foreground/30 hover:text-foreground",
              )}
            >
              {r.label}
            </button>
          ))}
        </div>
        <span className="flex basis-full items-center gap-2 sm:ml-auto sm:basis-auto">
          {fromLink && (
            <span className="rounded-full border border-success-border bg-success-bg px-2.5 py-1 text-xs whitespace-nowrap text-success-fg">Picked from your link</span>
          )}
          <span aria-live="polite" className="font-mono text-xs whitespace-nowrap text-muted-foreground">
            {all ? "Showing everything" : `Tailored for ${label}`}
          </span>
        </span>
      </div>

      <main className="mx-auto grid w-full max-w-[1480px] grid-cols-1 gap-3.5 px-5 pb-2.5 wide:grid-cols-12 fit:min-h-0 fit:flex-1">
        <div className={cn(column, "wide:col-span-3")}>
          <ProfileCard className="order-1 wide:order-none fit:flex-1" />
          <SkillsCard fits={fits} all={all} className="order-4 flex-none wide:order-none" />
        </div>
        <div className={cn(column, "wide:col-span-5")}>
          {/* split the column 50/50 so the latest roles and both schools are visible at once */}
          <ExperienceCard fits={fits} all={all} className="order-2 wide:order-none fit:flex-1 fit:basis-0" />
          <EducationCard fits={fits} all={all} className="order-5 wide:order-none fit:flex-1 fit:basis-0" />
        </div>
        <div className={cn(column, "wide:col-span-4")}>
          <ProjectsCard fits={fits} all={all} className="order-3 wide:order-none fit:flex-1" />
        </div>
      </main>

      <footer className="mx-auto flex w-full max-w-[1480px] flex-wrap gap-x-6 gap-y-1.5 px-5 text-xs text-muted-foreground">
        <span>
          Built on the{" "}
          <a className="text-brand hover:underline" href="https://github.com/dillionverma/portfolio" target="_blank" rel="noopener noreferrer">Magic UI portfolio template</a>{" "}
          by Dillion Verma (MIT) · layout ideas from{" "}
          <a className="text-brand hover:underline" href="https://beyondelo.com" target="_blank" rel="noopener noreferrer">beyondELO</a>
        </span>
        <span className="ml-auto flex gap-6">
          <VisitorCounter />
          <span>© {new Date().getFullYear()} {DATA.name}</span>
        </span>
      </footer>
    </div>
  );
}
