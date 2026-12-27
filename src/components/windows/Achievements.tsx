"use client";

import { Images } from "lucide-react";
import { useState } from "react";
import { FilterChips } from "@/components/ui/FilterChips";
import { Lightbox } from "@/components/ui/Lightbox";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { achievements, type Achievement, type AchievementType } from "@/content/achievements";

type Filter = "All" | AchievementType;

const countOf = (type: AchievementType) => achievements.filter((item) => item.type === type).length;

const filters: { value: Filter; label: string; count: number }[] = [
  { value: "All", label: "All", count: achievements.length },
  { value: "Competition", label: "Competitions", count: countOf("Competition") },
  { value: "Award", label: "Awards", count: countOf("Award") },
  { value: "Bug Bounty", label: "Bug Bounty", count: countOf("Bug Bounty") },
];

const featured = achievements.filter((item) => item.featured);

const cardClass =
  "group relative overflow-hidden rounded-card border border-line bg-surface has-[button]:transition-colors has-[button]:hover:border-gold/40 has-focus-visible:border-gold/60";

type OpenProps = { item: Achievement; onOpen: (item: Achievement) => void };
type CardProps = OpenProps & { index: number };

/** Covers the whole card. Only cards with an image can be opened. */
function OpenButton({ item, onOpen }: OpenProps) {
  if (item.images.length === 0) return null;
  return (
    <button
      type="button"
      aria-label={`View image: ${item.result}, ${item.event}`}
      onClick={() => onOpen(item)}
      className="absolute inset-0 z-10 rounded-card"
    />
  );
}

function ImageCount({ count, className }: { count: number; className: string }) {
  if (count < 2) return null;
  return (
    <span
      className={`absolute flex items-center gap-1.5 rounded-full bg-ink/85 px-2.5 py-0.5 text-note text-cream ${className}`}
      aria-hidden="true"
    >
      <Images className="size-3.5" />
      {count}
    </span>
  );
}

function FeaturedCard({ item, index, onOpen }: CardProps) {
  const { result, event, organizer, year, images } = item;
  return (
    <li className={`${cardClass} flex min-h-52 flex-col @md:flex-row`}>
      <MediaFrame
        image={images[0]}
        name={organizer}
        index={index}
        alt={`${result}, ${event}`}
        sizes="(min-width: 768px) 480px, 100vw"
        className="aspect-[16/8] shrink-0 border-line @max-md:border-b @md:aspect-auto @md:w-[40%] @md:border-r"
      >
        <ImageCount count={images.length} className="bottom-2.5 left-2.5" />
      </MediaFrame>
      <div className="flex flex-1 flex-col justify-center p-5">
        <h3 className="font-display text-[1.625rem] leading-tight font-semibold text-balance text-cream">{result}</h3>
        <p className="mt-2.5 leading-snug font-medium text-cream/90">{event}</p>
        <p className="mt-2 text-sm leading-normal text-sand">{organizer}</p>
        <p className="text-sm text-gold tabular-nums">{year}</p>
      </div>
      <OpenButton item={item} onOpen={onOpen} />
    </li>
  );
}

function SmallCard({ item, index, onOpen }: CardProps) {
  const { result, event, organizer, year, images } = item;
  return (
    <li className={`${cardClass} flex flex-col`}>
      <MediaFrame
        image={images[0]}
        name={organizer}
        index={index}
        alt={`${result}, ${event}`}
        sizes="(min-width: 768px) 340px, 100vw"
        className="aspect-[16/9] border-b border-line"
      >
        <ImageCount count={images.length} className="top-2.5 right-2.5" />
      </MediaFrame>
      <div className="flex flex-1 flex-col p-4.5">
        <h3 className="font-display text-xl leading-snug font-semibold text-cream">{result}</h3>
        <p className="mt-1.5 text-[0.9375rem] leading-snug text-cream/90">{event}</p>
        <p className="mt-auto pt-2.5 text-sm leading-normal text-sand">
          {organizer}, <span className="text-gold tabular-nums">{year}</span>
        </p>
      </div>
      <OpenButton item={item} onOpen={onOpen} />
    </li>
  );
}

export default function Achievements() {
  const [filter, setFilter] = useState<Filter>("All");
  const [viewing, setViewing] = useState<Achievement | null>(null);

  // "All" lists what is not already shown above. A filter lists every match.
  const results = achievements.filter((item) => (filter === "All" ? !item.featured : item.type === filter));

  return (
    <div className="px-5 pt-6 pb-10 @xl:px-8 @4xl:px-10 @4xl:pt-8">
      <ul aria-label="Featured achievements" className="grid gap-4 @3xl:grid-cols-2 @4xl:gap-5">
        {featured.map((item, index) => (
          <FeaturedCard key={item.id} item={item} index={index} onOpen={setViewing} />
        ))}
      </ul>

      <div className="mt-9">
        <FilterChips label="Filter achievements" options={filters} value={filter} onChange={setFilter} />
      </div>

      <ul aria-label="Achievements" className="mt-5 grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-3 @4xl:gap-5">
        {results.map((item, index) => (
          <SmallCard key={item.id} item={item} index={index} onOpen={setViewing} />
        ))}
      </ul>

      {viewing && (
        <Lightbox
          images={viewing.images}
          title={viewing.result}
          caption={viewing.event.includes(viewing.year) ? viewing.event : `${viewing.event}, ${viewing.year}`}
          onClose={() => setViewing(null)}
        />
      )}
    </div>
  );
}
