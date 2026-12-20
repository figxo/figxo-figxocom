import React, { useMemo, useState } from "react";
import { Upload, X, CheckCircle2, AlertCircle } from "lucide-react";
import type { DomainStockItem } from "../data/domainStock";
import type { GscDomainMetrics } from "../types/webmaster";
import { parseGscImportText } from "../utils/webmasterTracker";
import { useUiLanguage } from "../i18n/UiLanguageContext";

interface GscImportModalProps {
  open: boolean;
  domains: DomainStockItem[];
  defaultDomain?: string;
  onClose: () => void;
  onApplyGscMetrics: (
    entries: Array<{ domain: string; metrics: GscDomainMetrics }>
  ) => void;
}

const SAMPLE_GSC_CSV_ID = `domain,indexed,submitted,clicks,impressions,position,query
calculate.my.id,18,24,142,3890,14.2,kalkulator persentase online
converts.web.id,42,45,610,12400,7.8,convert pdf ke word gratis`;

const SAMPLE_GSC_CSV_EN = `domain,indexed,submitted,clicks,impressions,position,query
calculate.com,18,24,142,3890,14.2,online percentage calculator
converts.net,42,45,610,12400,7.8,free pdf to word converter`;

export const GscImportModal: React.FC<GscImportModalProps> = ({
  open,
  domains,
  defaultDomain,
  onClose,
  onApplyGscMetrics,
}) => {
  const { isEn, tr } = useUiLanguage();
  const [rawText, setRawText] = useState("");
  const [fallbackDomain, setFallbackDomain] = useState(defaultDomain || "");

  const preview = useMemo(() => {
    if (!rawText.trim()) return null;
    return parseGscImportText(rawText, domains, fallbackDomain || undefined);
  }, [domains, fallbackDomain, rawText]);

  if (!open) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setRawText(reader.result);
      }
    };
    reader.readAsText(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!preview || preview.matched.length === 0) return;
    onApplyGscMetrics(preview.matched);
    setRawText("");
    onClose();
  };

  const localizeError = (errMsg: string) => {
    if (!isEn) return errMsg;
    if (errMsg.includes("kosong")) return "GSC CSV/JSON input is empty.";
    if (errMsg.includes("JSON")) {
      return "Invalid GSC JSON format. Check quotes and brackets.";
    }
    if (errMsg.includes("header")) {
      return "GSC CSV requires at least 1 header row and 1 data row.";
    }
    return errMsg;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
      <div className="bg-white border border-slate-200 rounded-lg w-full max-w-2xl max-h-[92vh] overflow-y-auto shadow-lg">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {tr(
                "Impor Metrik Google Search Console (CSV / JSON)",
                "Import Google Search Console Metrics (CSV / JSON)"
              )}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {tr(
                "Mengakuratkan rasio indeksasi (URL terindeks vs sitemap/submitted), klik, tayangan, dan posisi momentum.",
                "Calibrates exact indexation ratios (indexed vs. sitemap/submitted URLs), clicks, impressions, and momentum positions."
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={tr("Tutup modal impor GSC", "Close GSC import modal")}
            className="p-1.5 text-slate-400 hover:text-slate-900 rounded"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-slate-700 mb-1">
                {tr(
                  "Domain Default (Opsional — untuk CSV 1 Properti GSC)",
                  "Default Domain (Optional — for Single-Property GSC CSV)"
                )}
              </label>
              <select
                value={fallbackDomain}
                onChange={(e) => setFallbackDomain(e.target.value)}
                className="w-full px-2.5 py-2 font-mono bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="">
                  {tr(
                    "Deteksi otomatis dari kolom URL / domain",
                    "Auto-detect from URL / domain column"
                  )}
                </option>
                {domains.map((d) => (
                  <option key={d.id} value={d.domain}>
                    {d.domain}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-medium text-slate-700 mb-1">
                {tr(
                  "Unggah File CSV / JSON dari GSC",
                  "Upload CSV / JSON File from GSC"
                )}
              </label>
              <label className="flex items-center justify-center gap-2 px-3 py-2 bg-slate-50 border border-dashed border-slate-300 hover:border-emerald-500 rounded-md cursor-pointer text-slate-700">
                <Upload className="w-3.5 h-3.5" />
                <span>{tr("Pilih file (.csv / .json)", "Choose file (.csv / .json)")}</span>
                <input
                  type="file"
                  accept=".csv,.json,.txt"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <label className="font-medium text-slate-700">
                {tr(
                  "Tempel CSV atau JSON Metrik GSC",
                  "Paste GSC Metrics CSV or JSON"
                )}
              </label>
              <button
                type="button"
                onClick={() => setRawText(isEn ? SAMPLE_GSC_CSV_EN : SAMPLE_GSC_CSV_ID)}
                className="text-emerald-700 hover:underline font-medium"
              >
                {tr("Muat Contoh Format CSV", "Load Sample CSV Format")}
              </button>
            </div>
            <textarea
              rows={6}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder={tr(
                `Contoh CSV:\ndomain,indexed,submitted,clicks,impressions,position,query\ncalculate.my.id,18,24,142,3890,14.2,kalkulator online\n\nAtau ekspor Top Pages / JSON: [{"domain":"calculate.my.id","indexed":18,"submitted":24}]`,
                `CSV Example:\ndomain,indexed,submitted,clicks,impressions,position,query\ncalculate.com,18,24,142,3890,14.2,online calculator\n\nOr Top Pages / JSON export: [{"domain":"calculate.com","indexed":18,"submitted":24}]`
              )}
              className="w-full px-3 py-2 font-mono bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
            />
          </div>

          {/* Live Parse Preview */}
          {preview && (
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-md space-y-2">
              {preview.error ? (
                <p className="text-red-700 flex items-center gap-1.5 font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {localizeError(preview.error)}
                </p>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-slate-900 inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      {tr(
                        `Terdeteksi ${preview.matched.length} domain cocok di stok`,
                        `Detected ${preview.matched.length} matching domains in stock`
                      )}
                    </p>
                    {preview.ignoredRows > 0 && (
                      <span className="text-slate-500">
                        {tr(
                          `${preview.ignoredRows} baris tidak cocok dengan inventaris diabaikan`,
                          `${preview.ignoredRows} unmatched rows ignored`
                        )}
                      </span>
                    )}
                  </div>

                  {preview.matched.length > 0 && (
                    <div className="max-h-36 overflow-y-auto divide-y divide-slate-200 border border-slate-200 rounded bg-white">
                      {preview.matched.map(({ domain, metrics }) => (
                        <div
                          key={domain}
                          className="px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] tabular-nums"
                        >
                          <span className="font-mono font-semibold text-slate-900">
                            {domain}
                          </span>
                          <span className="text-slate-600 font-mono">
                            {tr("Indeks:", "Indexed:")}{" "}
                            {metrics.gscIndexedCount ?? "-"} /{" "}
                            {metrics.gscSubmittedCount ?? "-"} ·{" "}
                            {tr("Klik:", "Clicks:")} {metrics.clicks28d ?? "-"} ·{" "}
                            {tr("Imp:", "Imp:")} {metrics.impressions28d ?? "-"}{" "}
                            · {tr("Pos:", "Pos:")} {metrics.avgPosition ?? "-"}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          <div className="pt-2 border-t border-slate-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 font-medium text-slate-600 hover:text-slate-900"
            >
              {tr("Batal", "Cancel")}
            </button>
            <button
              type="submit"
              disabled={!preview || preview.matched.length === 0}
              className="px-4 py-1.5 font-medium text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 rounded-md transition-colors whitespace-nowrap"
            >
              {tr(
                `Terapkan ${preview?.matched.length ?? 0} Metrik GSC`,
                `Apply ${preview?.matched.length ?? 0} GSC Metrics`
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
