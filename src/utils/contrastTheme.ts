export type ContrastThemePalette = "pale-white" | "dark-navy" | "dark-green";

interface PaletteStops {
  bgCanvas: string;
  bgSurface: string;
  bgSubtle: string;
  bgBorder: string;
  fg900: string;
  fg800: string;
  fg700: string;
  fg600: string;
  fg500: string;
  fg400: string;
  emerald700: string;
  amber700: string;
  red700: string;
  sky700: string;
}

const BASE_STOPS: Record<ContrastThemePalette, PaletteStops> = {
  "pale-white": {
    bgCanvas: "#f8fafc",
    bgSurface: "#ffffff",
    bgSubtle: "#f1f5f9",
    bgBorder: "#e2e8f0",
    fg900: "#0f172a",
    fg800: "#1e293b",
    fg700: "#334155",
    fg600: "#475569",
    fg500: "#475569",
    fg400: "#64748b",
    emerald700: "#047857",
    amber700: "#b45309",
    red700: "#b91c1c",
    sky700: "#0369a1",
  },
  "dark-navy": {
    bgCanvas: "#0f172a",
    bgSurface: "#1e293b",
    bgSubtle: "#273449",
    bgBorder: "#334155",
    fg900: "#f1f5f9",
    fg800: "#f1f5f9",
    fg700: "#e2e8f0",
    fg600: "#cbd5e1",
    fg500: "#94a3b8",
    fg400: "#64748b",
    emerald700: "#6ee7b7",
    amber700: "#fcd34d",
    red700: "#fda4af",
    sky700: "#7dd3fc",
  },
  "dark-green": {
    bgCanvas: "#020804",
    bgSurface: "#06140c",
    bgSubtle: "#0a2013",
    bgBorder: "#133b23",
    fg900: "#f0fff5",
    fg800: "#e3fceb",
    fg700: "#cff5dc",
    fg600: "#b2e8c4",
    fg500: "#86d19f",
    fg400: "#68b884",
    emerald700: "#4ade80",
    amber700: "#fde047",
    red700: "#fca5a5",
    sky700: "#7dd3fc",
  },
};

const LOW_STOPS: Record<ContrastThemePalette, PaletteStops> = {
  "pale-white": {
    bgCanvas: "#e2e8f0",
    bgSurface: "#eef2f6",
    bgSubtle: "#d7e0ea",
    bgBorder: "#cbd5e1",
    fg900: "#4b5b70",
    fg800: "#54657a",
    fg700: "#5f7085",
    fg600: "#6a7b90",
    fg500: "#74859a",
    fg400: "#8898ab",
    emerald700: "#4e7c6f",
    amber700: "#8a6d4b",
    red700: "#8d5858",
    sky700: "#4f758b",
  },
  "dark-navy": {
    bgCanvas: "#1a2538",
    bgSurface: "#263449",
    bgSubtle: "#304057",
    bgBorder: "#3f516b",
    fg900: "#a6b6cc",
    fg800: "#9badc4",
    fg700: "#8fa1b8",
    fg600: "#8395ad",
    fg500: "#74869e",
    fg400: "#64768f",
    emerald700: "#6da996",
    amber700: "#bfa869",
    red700: "#b5858d",
    sky700: "#74a0bc",
  },
  "dark-green": {
    bgCanvas: "#0d2115",
    bgSurface: "#122b1c",
    bgSubtle: "#183724",
    bgBorder: "#214930",
    fg900: "#76ab88",
    fg800: "#6da17e",
    fg700: "#629473",
    fg600: "#578768",
    fg500: "#4c7a5c",
    fg400: "#436d52",
    emerald700: "#529b6e",
    amber700: "#a39a56",
    red700: "#9e737b",
    sky700: "#5a90a6",
  },
};

const HIGH_STOPS: Record<ContrastThemePalette, PaletteStops> = {
  "pale-white": {
    bgCanvas: "#f4f6f9",
    bgSurface: "#fcfdff",
    bgSubtle: "#e8edf3",
    bgBorder: "#94a3b8",
    fg900: "#090f1d",
    fg800: "#0f172a",
    fg700: "#172033",
    fg600: "#1e293b",
    fg500: "#283548",
    fg400: "#334155",
    emerald700: "#064e3b",
    amber700: "#78350f",
    red700: "#881337",
    sky700: "#0c4a6e",
  },
  "dark-navy": {
    bgCanvas: "#0b1120",
    bgSurface: "#162032",
    bgSubtle: "#1e293b",
    bgBorder: "#475569",
    fg900: "#f8fafc",
    fg800: "#f1f5f9",
    fg700: "#e2e8f0",
    fg600: "#dce6f2",
    fg500: "#cbd5e1",
    fg400: "#b6c4d6",
    emerald700: "#a7f3d0",
    amber700: "#fde68a",
    red700: "#fecdd3",
    sky700: "#bae6fd",
  },
  "dark-green": {
    bgCanvas: "#030b06",
    bgSurface: "#08180e",
    bgSubtle: "#0c2415",
    bgBorder: "#2d8a52",
    fg900: "#f0fff5",
    fg800: "#e3fceb",
    fg700: "#d4fae0",
    fg600: "#c2f7d4",
    fg500: "#aaf2c2",
    fg400: "#91ebb0",
    emerald700: "#bbf7d0",
    amber700: "#fef08a",
    red700: "#fecdd3",
    sky700: "#bae6fd",
  },
};

const CSS_VAR_MAP: Array<[keyof PaletteStops, string]> = [
  ["bgCanvas", "--wt-bg-canvas"],
  ["bgSurface", "--wt-bg-surface"],
  ["bgSubtle", "--wt-bg-subtle"],
  ["bgBorder", "--wt-bg-border"],
  ["fg900", "--wt-fg-900"],
  ["fg800", "--wt-fg-800"],
  ["fg700", "--wt-fg-700"],
  ["fg600", "--wt-fg-600"],
  ["fg500", "--wt-fg-500"],
  ["fg400", "--wt-fg-400"],
  ["emerald700", "--wt-fg-emerald-700"],
  ["amber700", "--wt-fg-amber-700"],
  ["red700", "--wt-fg-red-700"],
  ["sky700", "--wt-fg-sky-700"],
];

function parseHex(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function mixHex(a: string, b: string, t: number): string {
  const [ar, ag, ab] = parseHex(a);
  const [br, bg, bb] = parseHex(b);
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bl = Math.round(ab + (bb - ab) * t);
  return `#${((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1)}`;
}

export function clampContrastValue(value: unknown): number {
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num)) return 50;
  return Math.max(0, Math.min(100, Math.round(num)));
}

export function applyFontContrastToDocument(
  palette: ContrastThemePalette,
  contrast: number
): void {
  const root = document.documentElement;
  const clamped = clampContrastValue(contrast);

  if (clamped === 50) {
    root.removeAttribute("data-font-contrast-active");
    root.removeAttribute("data-font-contrast");
    for (const [, cssVar] of CSS_VAR_MAP) {
      root.style.removeProperty(cssVar);
    }
    return;
  }

  const base = BASE_STOPS[palette];
  const target = clamped < 50 ? LOW_STOPS[palette] : HIGH_STOPS[palette];
  const t = clamped < 50 ? (50 - clamped) / 50 : (clamped - 50) / 50;

  root.setAttribute("data-font-contrast-active", "true");
  root.setAttribute("data-font-contrast", String(clamped));

  for (const [key, cssVar] of CSS_VAR_MAP) {
    root.style.setProperty(cssVar, mixHex(base[key], target[key], t));
  }
}
