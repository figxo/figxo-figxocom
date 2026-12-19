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
    fg500: "#64748b",
    fg400: "#94a3b8",
    emerald700: "#047857",
    amber700: "#b45309",
    red700: "#b91c1c",
    sky700: "#0369a1",
  },
  "dark-navy": {
    bgCanvas: "#060d1b",
    bgSurface: "#0c172c",
    bgSubtle: "#13223e",
    bgBorder: "#1f355c",
    fg900: "#f8fbff",
    fg800: "#eef4fc",
    fg700: "#dee8f7",
    fg600: "#c5d6ee",
    fg500: "#9cb5d9",
    fg400: "#7f9cc4",
    emerald700: "#7dd3fc",
    amber700: "#fcd34d",
    red700: "#fca5a5",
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
    bgCanvas: "#dde3ea",
    bgSurface: "#e8ecf1",
    bgSubtle: "#d4dce5",
    bgBorder: "#c8d2de",
    fg900: "#516072",
    fg800: "#5a697b",
    fg700: "#657487",
    fg600: "#708093",
    fg500: "#7c8c9e",
    fg400: "#8e9daf",
    emerald700: "#4e7c6f",
    amber700: "#8a6d4b",
    red700: "#8d5858",
    sky700: "#4f758b",
  },
  "dark-navy": {
    bgCanvas: "#14223a",
    bgSurface: "#192a46",
    bgSubtle: "#213659",
    bgBorder: "#2b4570",
    fg900: "#8ea6c9",
    fg800: "#849cbf",
    fg700: "#7890b4",
    fg600: "#6d84a7",
    fg500: "#617799",
    fg400: "#556b8b",
    emerald700: "#6c98b5",
    amber700: "#a89259",
    red700: "#a8797e",
    sky700: "#6c98b5",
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
    bgCanvas: "#ffffff",
    bgSurface: "#ffffff",
    bgSubtle: "#eef2f6",
    bgBorder: "#94a3b8",
    fg900: "#000000",
    fg800: "#000000",
    fg700: "#05070a",
    fg600: "#0b0f17",
    fg500: "#111827",
    fg400: "#1f2937",
    emerald700: "#023828",
    amber700: "#5c2704",
    red700: "#630d0d",
    sky700: "#06324d",
  },
  "dark-navy": {
    bgCanvas: "#000000",
    bgSurface: "#02050c",
    bgSubtle: "#081224",
    bgBorder: "#4e78b5",
    fg900: "#ffffff",
    fg800: "#ffffff",
    fg700: "#f8fbff",
    fg600: "#f0f6ff",
    fg500: "#e2eeff",
    fg400: "#d4e4fc",
    emerald700: "#e0f2fe",
    amber700: "#fef9c3",
    red700: "#ffe4e6",
    sky700: "#e0f2fe",
  },
  "dark-green": {
    bgCanvas: "#000000",
    bgSurface: "#010603",
    bgSubtle: "#05140b",
    bgBorder: "#3ca164",
    fg900: "#ffffff",
    fg800: "#f7fff9",
    fg700: "#efffef",
    fg600: "#e2ffe9",
    fg500: "#ccffdc",
    fg400: "#b8ffd0",
    emerald700: "#dcfce7",
    amber700: "#fefce8",
    red700: "#ffe4e6",
    sky700: "#e0f2fe",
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
