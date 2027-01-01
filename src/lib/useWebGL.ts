// useWebGL — one honest check for "can this device run the 3D object".
// Cached after the first call; a null context means the CSS twin shows.

import { useMemo } from "react";

let cached: boolean | null = null;

function probe(): boolean {
  if (cached !== null) return cached;
  try {
    const canvas = document.createElement("canvas");
    cached = !!(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    cached = false;
  }
  return cached;
}

export function useWebGL(): boolean {
  return useMemo(probe, []);
}
