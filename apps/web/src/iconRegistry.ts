import type React from "react";
import {
  Jeepney, Tricycle, PesoSign, SariSariStore, BahayKubo, Bagyo, Brownout,
  BarangayHall, Salakot, Niyog, PhSun, EWallet,
  Api, Webhook, Agent, Prompt, Token, VectorDb, EdgeFunction, Deploy,
  Terminal, GitBranch, PullRequest, Bug, Database, LlmSparkles,
  Home, Search, Settings, Bell, Heart, Bookmark, Share, Plus, Check, Close,
  ArrowRight, Menu, User, Calendar,
  ICON_BY_NAME,
  toParsedBase,
  renderStyledSvg,
  type FlickiIconProps,
  type StyleName,
  type WeightValue,
} from "flicki-react";
import manifest from "./generated/icons-manifest.json";

export interface ManifestIconEntry {
  name: string;
  category: "filipino" | "dev-ai" | "ui";
  tags: string[];
  defaultWeight: number;
  motion: string;
}

export interface IconsManifest {
  version: string;
  baseCount: number;
  styleCount: number;
  weightCount: number;
  totalIcons: number;
  styles: StyleName[];
  weights: WeightValue[];
  icons: ManifestIconEntry[];
}

const rawManifest = manifest as unknown as {
  version: string;
  baseCount: number;
  styleCount: number;
  weightCount: number;
  totalIcons: number;
  styles: StyleName[];
  weights: WeightValue[];
  icons: Array<{ name: string; category: "filipino" | "dev-ai" | "ui"; tags: string[]; defaultWeight: number }>;
};

export const MANIFEST: IconsManifest = {
  ...rawManifest,
  icons: rawManifest.icons.map((ic) => ({
    ...ic,
    motion: ICON_BY_NAME[ic.name]?.motionDesc || "Spring bounce",
  })),
};

export const ICON_COMPONENTS: Record<string, React.ComponentType<FlickiIconProps>> = {
  jeepney: Jeepney,
  tricycle: Tricycle,
  "peso-sign": PesoSign,
  "sari-sari-store": SariSariStore,
  "bahay-kubo": BahayKubo,
  bagyo: Bagyo,
  brownout: Brownout,
  "barangay-hall": BarangayHall,
  salakot: Salakot,
  niyog: Niyog,
  "ph-sun": PhSun,
  "e-wallet": EWallet,
  api: Api,
  webhook: Webhook,
  agent: Agent,
  prompt: Prompt,
  token: Token,
  "vector-db": VectorDb,
  "edge-function": EdgeFunction,
  deploy: Deploy,
  terminal: Terminal,
  "git-branch": GitBranch,
  "pull-request": PullRequest,
  bug: Bug,
  database: Database,
  "llm-sparkles": LlmSparkles,
  home: Home,
  search: Search,
  settings: Settings,
  bell: Bell,
  heart: Heart,
  bookmark: Bookmark,
  share: Share,
  plus: Plus,
  check: Check,
  close: Close,
  "arrow-right": ArrowRight,
  menu: Menu,
  user: User,
  calendar: Calendar,
};

export function toPascalCase(slug: string): string {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

export function getCompiledSvg(name: string, style: StyleName, weight: WeightValue): string {
  const def = ICON_BY_NAME[name];
  if (!def) return "";
  return renderStyledSvg(toParsedBase(def), style, weight);
}

export function getCategoryLabel(category: string): string {
  if (category === "filipino") return "Filipino";
  if (category === "dev-ai") return "Dev & AI";
  return "General UI";
}
