import {
  ChevronRight,
  Globe,
  AppWindow,
  BrainCircuit,
  Bot,
  AudioLines,
  Code2,
} from "lucide-react";
import type { ServiceIconName } from "../content/types";

/** A "go on" mark. It points the way the text runs: left in Persian, right in English. */
export function ForwardIcon() {
  return <ChevronRight size={16} className="icon-directional" aria-hidden="true" />;
}

export const SERVICE_ICONS: Record<ServiceIconName, typeof Globe> = {
  Globe,
  AppWindow,
  BrainCircuit,
  Bot,
  AudioLines,
  Code2,
};
