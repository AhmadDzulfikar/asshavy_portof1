import dynamic from "next/dynamic";
import { FileText, FolderCode, Mail, Trophy, UserRound, type LucideIcon } from "lucide-react";
import type { ComponentType } from "react";
import { windowIds, type WindowId } from "@/store/windows";
import { WindowLoading } from "./WindowLoading";

type App = {
  id: WindowId;
  title: string;
  icon: LucideIcon;
  /** Tile gradient in the dock, sampled from the scene. */
  tile: string;
  /** Loads the window code ahead of time, for example on hover. */
  preload: () => void;
  Content: ComponentType;
};

/**
 * One import per window, shared by `preload` and `dynamic`. A second import() of
 * the same file would end up in a separate chunk and download twice.
 */
const loadAbout = () => import("@/components/windows/About");
const loadResume = () => import("@/components/windows/Resume");
const loadProjects = () => import("@/components/windows/Projects");
const loadAchievements = () => import("@/components/windows/Achievements");
const loadContact = () => import("@/components/windows/Contact");

export const apps: Record<WindowId, App> = {
  about: {
    id: "about",
    title: "About",
    icon: UserRound,
    tile: "from-[#c8402f] to-[#7c1a17]",
    preload: () => void loadAbout(),
    Content: dynamic(loadAbout, { loading: WindowLoading }),
  },
  resume: {
    id: "resume",
    title: "Resume",
    icon: FileText,
    tile: "from-[#cf6432] to-[#82311a]",
    preload: () => void loadResume(),
    Content: dynamic(loadResume, { loading: WindowLoading }),
  },
  projects: {
    id: "projects",
    title: "Projects",
    icon: FolderCode,
    tile: "from-[#c98436] to-[#7d4717]",
    preload: () => void loadProjects(),
    Content: dynamic(loadProjects, { loading: WindowLoading }),
  },
  achievements: {
    id: "achievements",
    title: "Achievements",
    icon: Trophy,
    tile: "from-[#a5673a] to-[#59301b]",
    preload: () => void loadAchievements(),
    Content: dynamic(loadAchievements, { loading: WindowLoading }),
  },
  contact: {
    id: "contact",
    title: "Contact",
    icon: Mail,
    tile: "from-[#8f5144] to-[#4a231f]",
    preload: () => void loadContact(),
    Content: dynamic(loadContact, { loading: WindowLoading }),
  },
};

export const appList = windowIds.map((id) => apps[id]);

export const isWindowId = (value: string): value is WindowId => (windowIds as readonly string[]).includes(value);

export function getDockIcon(id: WindowId): HTMLElement | null {
  return document.querySelector<HTMLElement>(`[data-dock-icon="${id}"]`);
}
