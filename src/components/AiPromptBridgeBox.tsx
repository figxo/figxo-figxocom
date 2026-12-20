import React, { useEffect, useState } from "react";
import {
  Terminal,
  Copy,
  Check,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  RefreshCw,
} from "lucide-react";
import { useUiLanguage } from "../i18n/UiLanguageContext";
import { buildCoreSixPillarPromptBlock } from "../data/survivalPillars";
import { ToolTheorySection } from "./ToolTheorySection";

const STORAGE_INCLUDE_SIX_PILLARS_KEY = "writing_tool_include_6pillars_v1";

interface AiPromptBridgeBoxProps {
  toolLabel: string;
  buildPrompt: () => string;
  defaultOpen?: boolean;
}

const AI_TARGETS: Array<{
  id: string;
  nameId: string;
  nameEn: string;
  buildHref: (prompt: string) => string;
  supportsQueryPrefill: boolean;
}> = [
  {
    id: "gemini",
    nameId: "Buka Gemini",
    nameEn: "Open Gemini",
    buildHref: () => "https://gemini.google.com/app",
    supportsQueryPrefill: false,
  },
  {
    id: "chatgpt",
    nameId: "Buka ChatGPT",
    nameEn: "Open ChatGPT",
    buildHref: (prompt) =>
      `https://chatgpt.com/?q=${encodeURIComponent(prompt.slice(0, 1400))}`,
    supportsQueryPrefill: true,
  },
  {
    id: "grok",
    nameId: "Buka Grok",
    nameEn: "Open Grok",
    buildHref: (prompt) =>
      `https://grok.com/?q=${encodeURIComponent(prompt.slice(0, 1400))}`,
    supportsQueryPrefill: true,
  },
  {
    id: "qwen",
    nameId: "Buka Qwen",
    nameEn: "Open Qwen",
    buildHref: () => "https://chat.qwen.ai/",
    supportsQueryPrefill: false,
  },
  {
    id: "claude",
    nameId: "Buka Claude",
    nameEn: "Open Claude",
    buildHref: (prompt) =>
      `https://claude.ai/new?q=${encodeURIComponent(prompt.slice(0, 1400))}`,
    supportsQueryPrefill: true,
  },
  {
    id: "perplexity",
    nameId: "Buka Perplexity",
    nameEn: "Open Perplexity",
    buildHref: (prompt) =>
      `https://www.perplexity.ai/search?q=${encodeURIComponent(prompt.slice(0, 1400))}`,
    supportsQueryPrefill: true,
  },
];

export const AiPromptBridgeBox: React.FC<AiPromptBridgeBoxProps> = ({
  toolLabel,
  buildPrompt,
  defaultOpen = false,
}) => {
  const { isEn, tr } = useUiLanguage();
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [includeSixPillars, setIncludeSixPillars] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_INCLUDE_SIX_PILLARS_KEY);
      return saved === "false" ? false : true;
    } catch {
      return true;
    }
  });

  const composePrompt = React.useCallback(
    (withPillars: boolean) => {
      const base = buildPrompt();
      if (!withPillars) return base;
      const block = buildCoreSixPillarPromptBlock(isEn, `${toolLabel}\n${base}`);
      return `${base.trimEnd()}\n${block}`;
    },
    [buildPrompt, isEn, toolLabel]
  );

  const [promptText, setPromptText] = useState(() => composePrompt(includeSixPillars));
  const [copied, setCopied] = useState(false);
  const [launchedTarget, setLaunchedTarget] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setPromptText(composePrompt(includeSixPillars));
    }
  }, [isOpen, composePrompt, includeSixPillars]);

  const handleToggleSixPillars = (checked: boolean) => {
    setIncludeSixPillars(checked);
    try {
      localStorage.setItem(STORAGE_INCLUDE_SIX_PILLARS_KEY, String(checked));
    } catch {
      // ignore storage errors
    }
    setPromptText(composePrompt(checked));
  };

  const handleRefreshPrompt = () => {
    setPromptText(composePrompt(includeSixPillars));
  };

  const handleCopyPrompt = async () => {
    await navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleLaunchShortcut = async (targetName: string) => {
    try {
      await navigator.clipboard.writeText(promptText);
      setLaunchedTarget(targetName);
      setTimeout(() => setLaunchedTarget(null), 3500);
    } catch {
      // ignore clipboard errors if browser restricts
    }
  };

  return (
    <div className="space-y-6">
      <ToolTheorySection />
      <section className="bg-white border border-slate-200 rounded-lg">
      <div className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Terminal className="w-4 h-4 text-emerald-700 shrink-0" />
          <div className="min-w-0">
            <h3 className="text-xs font-semibold text-slate-900 truncate">
              {tr("Auto-Generate Prompt AI & Shortcut", "Auto-Generate AI Prompt & Shortcuts")} ({toolLabel})
            </h3>
            <p className="text-xs text-slate-500 truncate">
              {tr(
                "Ubah data fitur ini menjadi perintah siap kirim ke Gemini, ChatGPT, Grok, Qwen, Claude, atau Perplexity",
                "Turn this module's data into a ready-to-send prompt for Gemini, ChatGPT, Grok, Qwen, Claude, or Perplexity"
              )}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          <span>
            {isOpen
              ? tr("Tutup Panel Prompt", "Close Prompt Panel")
              : tr("Buat Prompt AI", "Generate AI Prompt")}
          </span>
          {isOpen ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {isOpen && (
        <div className="px-5 pb-5 pt-3 border-t border-slate-100 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-500">
              {tr(
                "Prompt otomatis dirakit dari input & hasil kerja Anda di modul",
                "Prompt is automatically assembled from your inputs & results in"
              )}{" "}
              <strong className="text-slate-800">{toolLabel}</strong>{" "}
              {tr("(dapat diedit sebelum dikirim)", "(editable before sending)")}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRefreshPrompt}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition-colors"
              >
                <RefreshCw className="w-3 h-3" />
                {tr("Sinkronkan Ulang", "Re-Sync Prompt")}
              </button>
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    {tr("Prompt Tersalin", "Prompt Copied")}
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    {tr("Salin Prompt", "Copy Prompt")}
                  </>
                )}
              </button>
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeSixPillars}
              onChange={(e) => handleToggleSixPillars(e.target.checked)}
              className="rounded border-slate-300 accent-emerald-600"
            />
            <span>
              {tr(
                "Sertakan 6 Pilar Survival Anti-AI Overview (data lokal dinamis, E-E-A-T, Pinterest/Reddit/Shorts, afiliasi & produk digital, Email List, SG CDN + Author Bio)",
                "Include 6 Anti-AI Overview Survival Pillars (dynamic local data, E-E-A-T, Pinterest/Reddit/Shorts, affiliate & digital products, email list, SG CDN + Author Bio)"
              )}
            </span>
          </label>

          <textarea
            rows={9}
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
            className="w-full p-3 text-xs font-mono bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white leading-relaxed"
          />

          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-700">
                {tr(
                  "Shortcut Direct Link ke AI (otomatis menyalin prompt ke clipboard saat diklik):",
                  "Direct AI Shortcut Links (automatically copies prompt to clipboard on click):"
                )}
              </span>
              {launchedTarget && (
                <span className="text-xs font-medium text-emerald-700">
                  {tr(
                    `Prompt disalin untuk ${launchedTarget} — tinggal tempel (Ctrl+V) jika kolom chat belum terisi otomatis`,
                    `Prompt copied for ${launchedTarget} — simply paste (Ctrl+V) if chat input isn't pre-filled`
                  )}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {AI_TARGETS.map((ai) => {
                const targetName = isEn ? ai.nameEn : ai.nameId;
                return (
                  <a
                    key={ai.id}
                    href={ai.buildHref(promptText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleLaunchShortcut(targetName)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-800 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-800 border border-slate-200 hover:border-emerald-300 rounded-md transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-3 h-3 shrink-0" />
                    <span>{targetName}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
      </section>
    </div>
  );
};
