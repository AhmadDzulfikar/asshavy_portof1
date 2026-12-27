"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { useWindowScroll } from "@/components/desktop/WindowScroll";
import { Chip, ChipList } from "@/components/ui/Chip";
import { Lightbox } from "@/components/ui/Lightbox";
import { MapleLeaf } from "@/components/ui/MapleLeaf";
import {
  certifications,
  community,
  education,
  experience,
  leadership,
  training,
  type Certification,
  type CommunityItem,
  type ResumeEntry,
} from "@/content/resume";
import type { ContentImage } from "@/content/images";
import { skillGroups } from "@/content/skills";
import { usePrefersReducedMotion } from "@/lib/hooks";

const sections = ["Experience", "Training", "Leadership", "Education", "Certifications", "Skills"] as const;
type Section = (typeof sections)[number];

/** What the image viewer shows. */
type Viewing = { images: ContentImage[]; title: string; caption: string; captionBelow?: boolean };

const sectionId = (section: Section) => `resume-${section.toLowerCase()}`;

/** Every logo sits in the same slot, without a box, so they all share one size and one left edge. */
function EntryLogo({ src }: { src: string | null }) {
  if (!src) return <MapleLeaf variant="outline" className="size-14 shrink-0 text-gold/70 [&_path]:stroke-2" />;
  return <Image src={src} alt="" width={56} height={56} className="size-14 shrink-0 object-contain" />;
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-2.5 max-w-[70ch] list-disc space-y-1.5 pl-4.5 text-cream/90 marker:text-gold/70">
      {items.map((item) => (
        <li key={item} className="pl-1">
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Running text with commas. A single item never breaks across two lines. */
function CommaList({ items }: { items: string[] }) {
  return items.map((item, index) => (
    <Fragment key={item}>
      <span className="whitespace-nowrap">
        {item}
        {index < items.length - 1 && ","}
      </span>{" "}
    </Fragment>
  ));
}

function EntryName({ name, organizer }: { name: string; organizer?: string }) {
  return (
    <h4 className="text-[1.0625rem] leading-snug font-bold text-cream">
      {name}
      {organizer && <span className="font-medium text-sand">, {organizer}</span>}
    </h4>
  );
}

function RoleLine({ title, dates }: { title: string; dates: string }) {
  return (
    <div className="mt-0.5 flex flex-col gap-x-6 @xl:flex-row @xl:items-baseline @xl:justify-between">
      <p className="font-medium text-gold">{title}</p>
      <p className="shrink-0 text-sm text-sand tabular-nums">{dates}</p>
    </div>
  );
}

function Entry({ entry }: { entry: ResumeEntry }) {
  const { name, organizer, logo, roles, skills, compact } = entry;
  return (
    <article className="flex gap-3.5 border-t border-line pt-6 first:border-0 first:pt-0 @xl:gap-5">
      <EntryLogo src={logo} />
      <div className="min-w-0 flex-1">
        <EntryName name={name} organizer={organizer} />
        {roles.map((role, index) => (
          <div key={role.title} className={index > 0 ? "mt-5" : ""}>
            <RoleLine title={role.title} dates={role.dates} />
            {compact ? (
              <p className="mt-1 max-w-[70ch] text-cream/90">{role.points.join(" ")}</p>
            ) : (
              <Points items={role.points} />
            )}
          </div>
        ))}
        {skills && (
          <p className="mt-3.5 text-[0.9375rem] leading-relaxed text-sand">
            <span className="sr-only">Skills used: </span>
            <CommaList items={skills} />
          </p>
        )}
      </div>
    </article>
  );
}

function ResumeSection({ name, children }: { name: Section; children: ReactNode }) {
  const id = sectionId(name);
  return (
    <section aria-labelledby={`${id}-title`} data-resume-section={name}>
      <h3 id={`${id}-title`} className="mb-6 font-display text-[1.75rem] leading-tight font-semibold text-cream">
        {name}
      </h3>
      <div className="space-y-7">{children}</div>
    </section>
  );
}

function CertificationRow({ certification, onView }: { certification: Certification; onView: () => void }) {
  const { name, issuer, logo, year, inProgress, images } = certification;
  return (
    <li className="flex items-center gap-3.5 border-t border-line py-4 first:border-0 first:pt-0 last:pb-0 @xl:gap-5">
      <EntryLogo src={logo} />
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2">
        <div className="min-w-0 flex-1 basis-52">
          <p className="font-bold text-cream">{name}</p>
          <p className="text-sm text-sand">{year ? `${issuer}, ${year}` : issuer}</p>
        </div>
        {inProgress && <Chip tone="gold">In progress</Chip>}
        {images.length > 0 && (
          <button
            type="button"
            onClick={onView}
            className="min-h-9 rounded-full border border-line px-4 text-sm font-medium text-gold hover:border-gold/50 hover:bg-surface-raised max-md:min-h-11"
          >
            View certificate
          </button>
        )}
      </div>
    </li>
  );
}

/** One activity. The whole row is a button that opens its photo or certificate. */
function CommunityRow({ item, onView }: { item: CommunityItem; onView: () => void }) {
  const { role, organization, dates } = item;
  return (
    <li>
      <button
        type="button"
        onClick={onView}
        className="group -mx-3 flex w-[calc(100%+1.5rem)] items-center gap-4 rounded-lg px-3 py-2.5 text-left text-[0.9375rem] leading-normal transition-colors duration-200 hover:bg-surface-raised/70 focus-visible:bg-surface-raised/70 max-md:py-3"
      >
        <span className="grid min-w-0 flex-1 gap-x-4 @2xl:grid-cols-[minmax(0,1fr)_11.5rem_11rem]">
          <span className="text-cream transition-colors duration-200 group-hover:text-gold group-focus-visible:text-gold">
            {role}
          </span>
          <span className="text-sand">{organization}</span>
          <span className="text-sm text-sand tabular-nums @2xl:text-right">{dates}</span>
        </span>
        <span className="sr-only">, view image</span>
        <ArrowRight
          className="size-4 shrink-0 text-gold/80 transition-transform duration-200 ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </button>
    </li>
  );
}

/** Highlights the section at the top of the window while the visitor scrolls. */
function useCurrentSection() {
  const scroller = useWindowScroll();
  const [current, setCurrent] = useState<Section>("Experience");

  useEffect(() => {
    const element = scroller.current;
    if (!element) return;
    const update = () => {
      const top = element.getBoundingClientRect().top;
      const atEnd = element.scrollTop + element.clientHeight >= element.scrollHeight - 4;
      const targets = Array.from(element.querySelectorAll<HTMLElement>("[data-resume-section]"));
      const passed = targets.filter((target) => target.getBoundingClientRect().top - top < 140);
      const active = atEnd && element.scrollTop > 0 ? targets.at(-1) : (passed.at(-1) ?? targets[0]);
      if (active) setCurrent(active.dataset.resumeSection as Section);
    };
    element.addEventListener("scroll", update, { passive: true });
    return () => element.removeEventListener("scroll", update);
  }, [scroller]);

  return current;
}

export default function Resume() {
  const scroller = useWindowScroll();
  const nav = useRef<HTMLElement>(null);
  const current = useCurrentSection();
  const reducedMotion = usePrefersReducedMotion();
  const [viewing, setViewing] = useState<Viewing | null>(null);

  // Keep the active chip in view when the list is a horizontal row.
  useEffect(() => {
    const row = nav.current;
    const chip = row?.querySelector<HTMLElement>('[aria-current="true"]');
    if (row && chip && row.scrollWidth > row.clientWidth) {
      row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.clientWidth) / 2, behavior: "smooth" });
    }
  }, [current]);

  const goTo = (section: Section) => {
    const element = scroller.current;
    const target = element?.querySelector<HTMLElement>(`[data-resume-section="${section}"]`);
    if (!element || !target) return;
    const navIsRow = nav.current ? nav.current.clientWidth > element.clientWidth / 2 : false;
    const offset = navIsRow ? nav.current!.clientHeight + 20 : 32;
    const top = element.scrollTop + target.getBoundingClientRect().top - element.getBoundingClientRect().top - offset;
    element.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <div className="@4xl:grid @4xl:grid-cols-[190px_minmax(0,1fr)]">
      <nav
        ref={nav}
        aria-label="Resume sections"
        className="sticky top-0 z-10 flex gap-1.5 overflow-x-auto border-b border-line bg-ink px-4 py-2.5 [scrollbar-width:none] @4xl:top-0 @4xl:h-fit @4xl:flex-col @4xl:gap-0.5 @4xl:overflow-visible @4xl:border-0 @4xl:bg-transparent @4xl:py-8 @4xl:pr-3 @4xl:pl-6"
      >
        {sections.map((section) => {
          const active = section === current;
          return (
            <button
              key={section}
              type="button"
              aria-current={active}
              onClick={() => goTo(section)}
              className={`min-h-9 shrink-0 rounded-full px-3.5 text-left text-sm font-medium transition-colors max-md:min-h-11 @4xl:rounded-lg ${
                active ? "bg-gold/14 text-gold" : "text-sand hover:bg-surface-raised hover:text-cream"
              }`}
            >
              {section}
            </button>
          );
        })}
      </nav>

      <div className="space-y-14 px-5 pt-7 pb-12 @xl:px-8 @4xl:pt-8 @4xl:pr-10 @4xl:pl-6">
        <ResumeSection name="Experience">
          {experience.map((entry) => (
            <Entry key={entry.id} entry={entry} />
          ))}
        </ResumeSection>

        <ResumeSection name="Training">
          {training.map((entry) => (
            <Entry key={entry.id} entry={entry} />
          ))}
        </ResumeSection>

        <ResumeSection name="Leadership">
          {leadership.map((entry) => (
            <Entry key={entry.id} entry={entry} />
          ))}
          <div className="border-t border-line pt-6">
            <h4 className="text-[1.0625rem] font-bold text-cream">Community</h4>
            <ul className="mt-2 divide-y divide-line">
              {community.map((item) => (
                <CommunityRow
                  key={item.role}
                  item={item}
                  onView={() =>
                    setViewing({
                      images: item.images,
                      title: item.role,
                      caption: `${item.organization}, ${item.dates}`,
                      captionBelow: true,
                    })
                  }
                />
              ))}
            </ul>
          </div>
        </ResumeSection>

        <ResumeSection name="Education">
          <article className="flex gap-3.5 @xl:gap-5">
            <EntryLogo src={education.logo} />
            <div className="min-w-0 flex-1">
              <EntryName name={education.name} />
              <RoleLine title={education.degree} dates={education.dates} />
              <div className="mt-3.5">
                <ChipList items={education.courses} label="Courses" />
              </div>
            </div>
          </article>
        </ResumeSection>

        <ResumeSection name="Certifications">
          <ul>
            {certifications.map((certification) => (
              <CertificationRow
                key={certification.name}
                certification={certification}
                onView={() =>
                  setViewing({
                    images: certification.images,
                    title: certification.name,
                    caption: certification.issuer,
                  })
                }
              />
            ))}
          </ul>
        </ResumeSection>

        <ResumeSection name="Skills">
          <div className="divide-y divide-line">
            {skillGroups.map(({ name, core, other }) => (
              <div
                key={name}
                className="grid gap-x-8 gap-y-3 py-9 first:pt-1 last:pb-0 @2xl:grid-cols-[220px_minmax(0,1fr)] @2xl:py-10"
              >
                <h4 className="font-display text-xl leading-snug font-semibold text-balance text-cream">{name}</h4>
                <div>
                  <p className="text-[1.1875rem] leading-snug font-medium text-cream">
                    <CommaList items={core} />
                  </p>
                  <p className="mt-2.5 text-[0.9375rem] leading-[1.75] text-sand">
                    <CommaList items={other} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ResumeSection>
      </div>

      {viewing && <Lightbox {...viewing} onClose={() => setViewing(null)} />}
    </div>
  );
}
