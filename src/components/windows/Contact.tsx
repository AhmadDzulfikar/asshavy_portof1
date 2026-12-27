"use client";

import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Fragment, useEffect, useState, type ReactNode } from "react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { contact } from "@/content/profile";

const rowClass = "group flex items-center gap-4 py-6 @md:gap-5";
const valueClass =
  "min-w-0 text-lg leading-snug font-medium text-cream transition-colors duration-200 group-hover:text-gold @md:text-xl";

function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2200);
    return () => window.clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  const label = { idle: "Copy", copied: "Copied", failed: "Could not copy" }[state];
  return (
    <button
      type="button"
      onClick={copy}
      className="-my-2 -mr-2 ml-auto min-h-9 shrink-0 rounded-md px-2 text-sm font-medium text-gold underline-offset-4 hover:underline max-md:min-h-11"
    >
      <span aria-live="polite">{label}</span>
      <span className="sr-only"> email address</span>
    </button>
  );
}

/** Shows an address without the protocol. Long addresses only break after a slash. */
function Address({ url }: { url: string }) {
  const parts = url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "").split("/");
  return parts.map((part, index) => (
    <Fragment key={part}>
      <span className="whitespace-nowrap">
        {part}
        {index < parts.length - 1 && "/"}
      </span>
      <wbr />
    </Fragment>
  ));
}

function LinkRow({ href, name, icon }: { href: string; name: string; icon: ReactNode }) {
  return (
    <li>
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${rowClass} rounded-md`}>
        {icon}
        <span className={valueClass}>
          <span className="sr-only">{name}: </span>
          <Address url={href} />
        </span>
        <span className="sr-only">, opens in a new tab</span>
        <ArrowUpRight
          className="ml-auto size-5 shrink-0 text-gold transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </a>
    </li>
  );
}

export default function Contact() {
  return (
    <div className="mx-auto max-w-3xl px-6 pt-3 pb-7 @md:px-9 @md:pt-4">
      <ul className="divide-y divide-line">
        <li className={rowClass}>
          <Mail className="size-[22px] shrink-0 text-gold" strokeWidth={1.75} aria-hidden="true" />
          <a href={`mailto:${contact.email}`} className={`${valueClass} rounded-md wrap-anywhere`}>
            <span className="sr-only">Email: </span>
            {contact.email}
          </a>
          <CopyEmail />
        </li>
        <LinkRow
          href={contact.linkedin}
          name="LinkedIn"
          icon={<LinkedInIcon className="size-[22px] shrink-0 text-gold" />}
        />
        <LinkRow href={contact.github} name="GitHub" icon={<GitHubIcon className="size-[22px] shrink-0 text-gold" />} />
      </ul>
      <p className="flex items-center gap-4 border-t border-line pt-6 text-[0.9375rem] text-sand @md:gap-5">
        <MapPin className="mx-[2px] size-[18px] shrink-0 text-gold" strokeWidth={1.75} aria-hidden="true" />
        {contact.location}
      </p>
    </div>
  );
}
