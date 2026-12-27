"use client";

import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useWindowScroll } from "@/components/desktop/WindowScroll";
import { ChipList } from "@/components/ui/Chip";
import { FilterChips } from "@/components/ui/FilterChips";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { projects, type Project, type ProjectCategory } from "@/content/projects";

type Filter = "All" | ProjectCategory;

type ProjectLink = NonNullable<Project["link"]>;

const filters: { value: Filter; label: string }[] = [
  { value: "All", label: "All" },
  { value: "Security", label: "Security" },
  { value: "Web", label: "Web" },
];

/**
 * Round button on the picture. It is a sibling of the card button, never inside it.
 * The invisible border around it makes the touch area 44px.
 */
function LinkBadge({ link }: { link: ProjectLink }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.name}
      title={link.name}
      className="absolute top-2.5 right-2.5 z-10 flex size-9 items-center justify-center rounded-full border border-cream/30 bg-ink/90 text-cream shadow-[0_2px_10px_rgba(0,0,0,0.45)] transition-colors before:absolute before:-inset-[5px] before:rounded-full hover:border-gold hover:bg-gold hover:text-ink"
    >
      <ExternalLink className="size-4" strokeWidth={2} aria-hidden="true" />
    </a>
  );
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const { id, title, categories, summary, label, stack, link, image } = project;
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-card border border-line bg-surface transition-colors hover:border-gold/40 has-focus-visible:border-gold/60">
      <MediaFrame
        image={image}
        name={title}
        index={index}
        alt={title}
        sizes="(min-width: 768px) 420px, 100vw"
        className="aspect-[16/10] border-b border-line"
      />
      <div className="flex flex-1 flex-col p-4.5">
        <p className="text-note text-sand">{categories.join(" and ")}</p>
        <h3 className="mt-1 text-lg leading-snug font-bold text-cream">
          <button
            type="button"
            data-project={id}
            onClick={onOpen}
            className="text-left group-hover:text-gold after:absolute after:inset-0 after:rounded-card"
          >
            {title}
          </button>
        </h3>
        <p className="mt-1.5 text-[0.9375rem] leading-normal text-sand">{summary}</p>
        {label && <p className="mt-3 text-sm leading-snug font-medium text-gold">{label}</p>}
        <div className="mt-auto pt-4">
          <ChipList items={stack.slice(0, 5)} label={`Technology used in ${title}`} />
        </div>
      </div>
      {link && <LinkBadge link={link} />}
    </li>
  );
}

function DetailBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h4 className="mb-2 font-display text-xl font-semibold text-cream">{title}</h4>
      <div className="max-w-[70ch] text-cream/90">{children}</div>
    </section>
  );
}

function DetailList({ items }: { items: string[] }) {
  if (items.length === 1) return <p>{items[0]}</p>;
  return (
    <ul className="list-disc space-y-1.5 pl-4.5 marker:text-gold/70">
      {items.map((item) => (
        <li key={item} className="pl-1">
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectDetail({ project, onBack }: { project: Project; onBack: () => void }) {
  const { title, categories, year, label, role, problem, work, results, stack, link, image } = project;
  return (
    <article>
      <div className="sticky top-0 z-10 border-b border-line bg-ink px-3 py-2 @xl:px-6">
        <button
          type="button"
          autoFocus
          onClick={onBack}
          className="flex min-h-9 items-center gap-2 rounded-lg px-2.5 text-sm font-medium text-gold hover:bg-surface-raised max-md:min-h-11"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back
        </button>
      </div>
      {/* In a wide window the facts sit next to the picture, so the text below starts higher. */}
      <div className="grid gap-x-12 gap-y-7 px-5 pt-6 pb-12 @xl:px-8 @3xl:grid-cols-[minmax(0,1fr)_240px] @4xl:px-10">
        <MediaFrame
          image={image}
          alt={title}
          sizes="(min-width: 768px) 960px, 100vw"
          className={`rounded-card border border-line @3xl:col-span-2 @6xl:col-span-1 ${
            image ? "aspect-[16/9] @3xl:aspect-[5/2] @6xl:aspect-[2/1]" : "h-28 @3xl:h-36"
          }`}
        />
        <div className="space-y-8">
          <header>
            <h3 className="font-display text-3xl leading-tight font-semibold text-cream @3xl:text-4xl">{title}</h3>
            {label && (
              <p className="mt-2.5 leading-snug font-medium text-gold">{label}</p>
            )}
          </header>
          {problem && (
            <DetailBlock title="Problem">
              <p>{problem}</p>
            </DetailBlock>
          )}
          <DetailBlock title="What I did">
            <DetailList items={work} />
          </DetailBlock>
          {results && (
            <DetailBlock title="Results">
              <DetailList items={results} />
            </DetailBlock>
          )}
        </div>
        <dl className="h-fit space-y-5 text-[0.9375rem] leading-normal @3xl:mt-1.5 @6xl:col-start-2 @6xl:row-span-2 @6xl:row-start-1 @6xl:mt-0">
          <div>
            <dt className="text-sm text-sand">Role</dt>
            <dd className="mt-0.5 text-cream">{role}</dd>
          </div>
          <div>
            <dt className="text-sm text-sand">Category</dt>
            <dd className="mt-0.5 text-cream">
              {categories.join(" and ")}, {year}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-sand">Stack</dt>
            <dd className="mt-2">
              <ChipList items={stack} label="Stack" />
            </dd>
          </div>
          {link && (
            <div>
              <dt className="text-sm text-sand">Link</dt>
              <dd className="mt-0.5">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-gold underline-offset-4 hover:underline max-md:min-h-11"
                >
                  {link.name}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </dd>
            </div>
          )}
        </dl>
      </div>
    </article>
  );
}

export default function Projects() {
  const scroller = useWindowScroll();
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const returnTo = useRef<{ id: string; scrollTop: number } | null>(null);

  // The detail view starts at the top. Going back returns to the same card.
  useLayoutEffect(() => {
    const element = scroller.current;
    if (!element) return;
    if (selected) {
      element.scrollTo({ top: 0, behavior: "instant" });
    } else if (returnTo.current) {
      element.scrollTo({ top: returnTo.current.scrollTop, behavior: "instant" });
      element.querySelector<HTMLElement>(`[data-project="${returnTo.current.id}"]`)?.focus({ preventScroll: true });
      returnTo.current = null;
    }
  }, [selected, scroller]);

  if (selected) return <ProjectDetail project={selected} onBack={() => setSelected(null)} />;

  const visible = projects.filter((project) => filter === "All" || project.categories.includes(filter));

  return (
    <div className="px-5 pt-6 pb-10 @xl:px-8 @4xl:px-10 @4xl:pt-7">
      <FilterChips label="Filter projects" options={filters} value={filter} onChange={setFilter} />
      <ul className="mt-6 grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-3 @4xl:gap-5">
        {visible.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onOpen={() => {
              returnTo.current = { id: project.id, scrollTop: scroller.current?.scrollTop ?? 0 };
              setSelected(project);
            }}
          />
        ))}
      </ul>
    </div>
  );
}
