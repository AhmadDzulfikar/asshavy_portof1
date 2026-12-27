"use client";

import { Volume2, VolumeOff } from "lucide-react";
import { useState } from "react";
import { turnSoundOff, turnSoundOn } from "@/lib/ambientSound";

/** Ambient sound switch. It always starts off, and goes back to off when the sound cannot play. */
export function SoundButton() {
  const [on, setOn] = useState(false);
  const Icon = on ? Volume2 : VolumeOff;

  const toggle = () => {
    setOn(!on);
    if (on) turnSoundOff();
    else turnSoundOn().catch(() => setOn(false));
  };

  return (
    <button
      type="button"
      aria-label={on ? "Turn sound off" : "Turn sound on"}
      onClick={toggle}
      className={`flex size-7 shrink-0 items-center justify-center rounded-md hover:bg-cream/10 max-md:-ml-3 max-md:h-10 max-md:w-11 ${
        on ? "text-gold" : "text-cream"
      }`}
    >
      <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
