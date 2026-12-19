import React, { useCallback, useEffect, useRef, useState } from "react";
import { useUiLanguage } from "../i18n/UiLanguageContext";

const STORAGE_KEY = "writing_tool_wp_boxes_v1";

interface BoxOverlayItem {
  key: string;
  top: number;
  left: number;
  collapsed: boolean;
  label: string;
}

interface GlobalWpBoxTogglesProps {
  containerRef: React.RefObject<HTMLElement | null>;
  activeModule: string;
}

function loadCollapsedMap(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed as Record<string, boolean>;
      }
    }
  } catch {
    // ignore storage errors
  }
  return {};
}

function saveCollapsedMap(map: Record<string, boolean>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

function slugify(text: string): string {
  const cleaned = text
    .replace(/\d+/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 42);
  return cleaned || "box";
}

function isBoxCandidate(el: HTMLElement): boolean {
  const tag = el.tagName;
  if (
    tag !== "SECTION" &&
    tag !== "DIV" &&
    tag !== "FORM" &&
    tag !== "ARTICLE" &&
    tag !== "ASIDE"
  ) {
    return false;
  }

  // Skip overlay itself, modals, fixed elements, skeletons
  if (el.closest("[data-wp-overlay='true']")) return false;
  if (el.closest("[role='dialog']")) return false;
  if (el.closest(".fixed")) return false;
  if (el.classList.contains("animate-pulse")) return false;
  if (el.dataset.wpNoToggle === "true") return false;

  // Skip cards that already have a native WordPress toggle button
  if (el.querySelector("button[aria-expanded]")) return false;

  const cls = el.className;
  if (typeof cls !== "string") return false;

  const hasBorder = /\bborder\b/.test(cls) && !/\bborder-0\b/.test(cls);
  const hasRounded = /\brounded-(lg|xl)\b/.test(cls);
  const hasCardBg =
    /\bbg-white\b/.test(cls) ||
    /\bbg-red-50(\/\d+)?\b/.test(cls) ||
    /\bbg-amber-50(\/\d+)?\b/.test(cls) ||
    /\bbg-emerald-50(\/\d+)?\b/.test(cls) ||
    /\bbg-slate-50(\/\d+)?\b/.test(cls);

  if (!hasBorder || !hasRounded || !hasCardBg) return false;

  // Skip tiny inline/badge containers or pure empty centered placeholders
  if (el.children.length === 0) return false;
  const isCollapsedNow = el.getAttribute("data-wp-box-collapsed") === "true";

  const rect = el.getBoundingClientRect();
  if (rect.width < 220) return false;
  if (!isCollapsedNow && rect.height < 96) return false;

  // Require either a heading near the top OR substantial multi-child card
  const heading = el.querySelector("h1, h2, h3, h4");
  if (heading) {
    const hRect = heading.getBoundingClientRect();
    if (hRect.height > 0 && hRect.top - rect.top <= 130) {
      return true;
    }
  }

  // Fallback: card with >= 2 children where first child is a compact header bar (e.g. border-b)
  if (el.children.length >= 2) {
    const first = el.firstElementChild as HTMLElement | null;
    if (first) {
      const fCls = typeof first.className === "string" ? first.className : "";
      const fRect = first.getBoundingClientRect();
      if (
        (fCls.includes("border-b") || first.tagName === "LABEL") &&
        fRect.height > 0 &&
        fRect.height <= 96
      ) {
        return true;
      }
    }
  }

  return false;
}

function measureHeaderHeight(el: HTMLElement): { height: number; padTarget: HTMLElement | null; label: string } {
  const rect = el.getBoundingClientRect();
  const heading = el.querySelector("h1, h2, h3, h4") as HTMLElement | null;
  const first = el.firstElementChild as HTMLElement | null;

  let headerBottom = rect.top + 48;
  let padTarget: HTMLElement | null = null;
  let label = "";

  if (heading) {
    label = (heading.textContent || "").trim().replace(/\s+/g, " ").slice(0, 64);
  } else if (first) {
    label = (first.textContent || "").trim().replace(/\s+/g, " ").slice(0, 64);
  }

  const cs = window.getComputedStyle(el);
  const padTop = parseFloat(cs.paddingTop) || 0;
  const padBottom = padTop === 0 ? 0 : Math.min(Math.max(padTop, 10), 16);

  if (first) {
    const fRect = first.getBoundingClientRect();
    if (fRect.height > 0 && fRect.height <= 125 && fRect.top - rect.top <= 48) {
      headerBottom = fRect.bottom;
      padTarget = first;
    }
  }

  if (heading) {
    const hRect = heading.getBoundingClientRect();
    if (hRect.height > 0 && hRect.top - rect.top <= 130) {
      const headingBottomWithSpace = hRect.bottom;
      if (!padTarget) {
        headerBottom = headingBottomWithSpace;
        padTarget = heading;
      } else if (headingBottomWithSpace > headerBottom && headingBottomWithSpace - rect.top <= 130) {
        headerBottom = headingBottomWithSpace;
      }
    }
  }

  const height = Math.max(44, Math.min(148, Math.round(headerBottom - rect.top + padBottom)));
  return { height, padTarget, label };
}

function hasCollapsedAncestor(el: HTMLElement, root: HTMLElement): boolean {
  let curr = el.parentElement;
  while (curr && curr !== root) {
    if (curr.getAttribute("data-wp-box-collapsed") === "true") {
      return true;
    }
    curr = curr.parentElement;
  }
  return false;
}

export const GlobalWpBoxToggles: React.FC<GlobalWpBoxTogglesProps> = ({
  containerRef,
  activeModule,
}) => {
  const { isEn } = useUiLanguage();
  const [collapsedMap, setCollapsedMap] = useState<Record<string, boolean>>(() =>
    loadCollapsedMap()
  );
  const [overlays, setOverlays] = useState<BoxOverlayItem[]>([]);
  const collapsedMapRef = useRef(collapsedMap);
  const activeModuleRef = useRef(activeModule);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    collapsedMapRef.current = collapsedMap;
    saveCollapsedMap(collapsedMap);
  }, [collapsedMap]);

  useEffect(() => {
    activeModuleRef.current = activeModule;
  }, [activeModule]);

  const scanAndPosition = useCallback(() => {
    const root = containerRef.current;
    if (!root) return;

    // Domain AI Vault already has native WordPress triangle toggles + floating scroll archive
    if (activeModuleRef.current === "vault") {
      setOverlays((prev) => (prev.length === 0 ? prev : []));
      return;
    }

    const rootRect = root.getBoundingClientRect();
    const candidates = root.querySelectorAll<HTMLElement>(
      "section, div, form, article, aside"
    );
    const seenSlugs = new Map<string, number>();
    const nextOverlays: BoxOverlayItem[] = [];
    const activeElements = new Set<HTMLElement>();

    candidates.forEach((el) => {
      if (!isBoxCandidate(el)) return;

      // Skip inner boxes whose parent collapsible card is currently folded
      if (hasCollapsedAncestor(el, root)) return;

      const isCurrentlyCollapsed = el.getAttribute("data-wp-box-collapsed") === "true";

      let label = el.dataset.wpBoxLabel || "";
      let headerH = Number(el.dataset.wpHeaderH) || 0;

      if (!isCurrentlyCollapsed || !headerH) {
        const measured = measureHeaderHeight(el);
        headerH = measured.height;
        label = measured.label;
        el.dataset.wpHeaderH = String(headerH);
        el.dataset.wpBoxLabel = label;

        if (measured.padTarget && measured.padTarget.getAttribute("data-wp-pad-target") !== "true") {
          measured.padTarget.setAttribute("data-wp-pad-target", "true");
        }
      }

      const baseSlug = slugify(label);
      const count = (seenSlugs.get(baseSlug) ?? 0) + 1;
      seenSlugs.set(baseSlug, count);
      const boxKey = `${activeModuleRef.current}:${baseSlug}-${count}`;
      const isCollapsed = Boolean(collapsedMapRef.current[boxKey]);

      activeElements.add(el);

      if (el.getAttribute("data-wp-box") !== "true") {
        el.setAttribute("data-wp-box", "true");
      }
      if (el.getAttribute("data-wp-box-key") !== boxKey) {
        el.setAttribute("data-wp-box-key", boxKey);
      }
      const nextCollapsedAttr = isCollapsed ? "true" : "false";
      if (el.getAttribute("data-wp-box-collapsed") !== nextCollapsedAttr) {
        el.setAttribute("data-wp-box-collapsed", nextCollapsedAttr);
      }
      const targetHeightVar = `${headerH}px`;
      if (el.style.getPropertyValue("--wp-box-header-h") !== targetHeightVar) {
        el.style.setProperty("--wp-box-header-h", targetHeightVar);
      }

      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      nextOverlays.push({
        key: boxKey,
        top: Math.round(rect.top - rootRect.top + 8),
        left: Math.round(rect.right - rootRect.left - 34),
        collapsed: isCollapsed,
        label,
      });
    });

    // Clean up any stale box attributes on elements no longer eligible
    root.querySelectorAll<HTMLElement>("[data-wp-box='true']").forEach((el) => {
      if (!activeElements.has(el)) {
        el.removeAttribute("data-wp-box");
        el.removeAttribute("data-wp-box-collapsed");
        el.removeAttribute("data-wp-box-key");
      }
    });

    setOverlays((prev) => {
      if (
        prev.length === nextOverlays.length &&
        prev.every(
          (item, i) =>
            item.key === nextOverlays[i].key &&
            item.top === nextOverlays[i].top &&
            item.left === nextOverlays[i].left &&
            item.collapsed === nextOverlays[i].collapsed
        )
      ) {
        return prev;
      }
      return nextOverlays;
    });
  }, [containerRef]);

  const scheduleScan = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      scanAndPosition();
    });
  }, [scanAndPosition]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    // Initial scan after module paints
    scheduleScan();
    const timer = window.setTimeout(scheduleScan, 120);

    const mutationObserver = new MutationObserver(() => {
      scheduleScan();
    });
    mutationObserver.observe(root, {
      childList: true,
      subtree: true,
    });

    const resizeObserver = new ResizeObserver(() => {
      scheduleScan();
    });
    resizeObserver.observe(root);

    window.addEventListener("resize", scheduleScan, { passive: true });

    return () => {
      window.clearTimeout(timer);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      mutationObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("resize", scheduleScan);
    };
  }, [containerRef, activeModule, scheduleScan]);

  // Re-scan immediately when collapsed state changes
  useEffect(() => {
    scheduleScan();
  }, [collapsedMap, scheduleScan]);

  const handleToggle = (boxKey: string) => {
    setCollapsedMap((prev) => ({
      ...prev,
      [boxKey]: !prev[boxKey],
    }));
  };

  if (activeModule === "vault" || overlays.length === 0) {
    return null;
  }

  return (
    <div
      data-wp-overlay="true"
      aria-hidden={false}
      className="pointer-events-none absolute inset-0 z-[15]"
    >
      {overlays.map((item) => {
        const tooltip = item.collapsed
          ? isEn
            ? `Expand box${item.label ? `: ${item.label}` : ""}`
            : `Buka kotak${item.label ? `: ${item.label}` : ""}`
          : isEn
          ? `Collapse box${item.label ? `: ${item.label}` : ""}`
          : `Lipat kotak${item.label ? `: ${item.label}` : ""}`;

        return (
          <button
            key={item.key}
            type="button"
            onClick={() => handleToggle(item.key)}
            aria-expanded={!item.collapsed}
            aria-label={tooltip}
            title={tooltip}
            style={{ top: `${item.top}px`, left: `${item.left}px` }}
            className="pointer-events-auto absolute w-6 h-6 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-900 bg-white/90 hover:bg-slate-200/80 border border-slate-200/80 shadow-2xs transition-colors"
          >
            <svg
              viewBox="0 0 12 12"
              className={`w-2.5 h-2.5 transition-transform duration-200 ${
                item.collapsed ? "rotate-180" : "rotate-0"
              }`}
              aria-hidden="true"
            >
              <path d="M2 8.25L6 3.5L10 8.25H2Z" fill="currentColor" />
            </svg>
          </button>
        );
      })}
    </div>
  );
};
