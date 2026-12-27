import { Bug, CodeXml, Crosshair, MonitorCheck, Radar, UsersRound, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { profile, type FocusIcon } from "@/content/profile";
import { portraitImage } from "./portrait";

const focusIcons: Record<FocusIcon, LucideIcon> = {
  web: Bug,
  detection: Radar,
  soc: MonitorCheck,
  hunting: Crosshair,
  leadership: UsersRound,
  development: CodeXml,
};

export default function About() {
  return (
    <div className="px-5 py-7 @xl:px-8 @3xl:px-10 @3xl:py-9">
      <div className="flex flex-col gap-6 @3xl:flex-row @3xl:gap-11">
        <Image
          {...portraitImage}
          alt={portraitImage.alt}
          loading="eager"
          className="size-36 shrink-0 rounded-full border border-line object-cover @3xl:size-56"
        />
        <div>
          <p className="text-sm font-medium text-gold">{profile.role}</p>
          <h3 className="mt-1 font-display text-4xl leading-tight font-semibold text-cream @3xl:text-[2.75rem]">
            {profile.heading}
          </h3>
          <div className="mt-4 max-w-[68ch] space-y-3.5 text-cream/90">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
      <ul aria-label="Focus areas" className="mt-8 grid gap-3 @md:grid-cols-2 @3xl:grid-cols-3">
        {profile.focusAreas.map(({ label, icon }) => {
          const Icon = focusIcons[icon];
          return (
            <li key={label} className="flex items-center gap-3.5 rounded-card border border-line bg-surface px-4 py-3.5">
              <Icon className="size-5 shrink-0 text-gold" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-medium text-cream">{label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
