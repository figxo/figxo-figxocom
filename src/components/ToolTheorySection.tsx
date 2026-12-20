import React from "react";
import {
  BookOpenCheck,
  AlertTriangle,
  CheckCircle2,
  Target,
  ShieldAlert,
  ClipboardList,
  ArrowRight,
} from "lucide-react";
import { useUiLanguage } from "../i18n/UiLanguageContext";
import { useToolNavigation } from "../i18n/ToolNavigationContext";
import { getPageSeoByModule, type SeoModuleId } from "../seo/pageMeta";
import { TOOL_THEORY_BY_ID } from "../seo/toolTheory";

interface ToolTheorySectionProps {
  moduleId?: SeoModuleId;
}

export const ToolTheorySection: React.FC<ToolTheorySectionProps> = ({
  moduleId,
}) => {
  const { isEn, tr } = useUiLanguage();
  const { activeModule, navigateToModule } = useToolNavigation();

  const resolvedId: SeoModuleId = moduleId ?? activeModule ?? "dashboard";
  const entry = TOOL_THEORY_BY_ID[resolvedId] ?? TOOL_THEORY_BY_ID.dashboard;
  const content = isEn ? entry.en : entry.idLang;
  const headingId = `tool-theory-heading-${entry.id}`;

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: SeoModuleId
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateToModule(targetId);
  };

  return (
    <section
      aria-labelledby={headingId}
      data-wp-no-toggle="true"
      className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-5"
    >
      {/* Header & Lenses */}
      <header className="pb-4 border-b border-slate-100 space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-700">
          <BookOpenCheck className="w-4 h-4 shrink-0" />
          <span className="uppercase tracking-wider">
            {tr("Landasan Teori & Perspektif:", "Theory & Discipline Lens:")}{" "}
            {entry.lenses.join(" · ")}
          </span>
        </div>
        <h2
          id={headingId}
          className="text-base sm:text-lg font-semibold text-slate-900 leading-snug"
        >
          {content.headline}
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
          {content.foundation}
        </p>
      </header>

      {/* Debunked Misconception (Myth vs Reality) */}
      <article className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-md border border-amber-200 bg-amber-50/70 p-4 space-y-1.5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-amber-800 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            {tr("Miskonsepsi Umum (Mitos)", "Common Misconception (Myth)")}
          </h3>
          <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
            {content.misconceptionMyth}
          </p>
        </div>

        <div className="rounded-md border border-emerald-200 bg-emerald-50/70 p-4 space-y-1.5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-emerald-800 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            {tr("Realita yang Terbukti", "Debunked Reality")}
          </h3>
          <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
            {content.misconceptionReality}
          </p>
        </div>
      </article>

      {/* Purpose, Limitations & User Homework */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pt-1">
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-900 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            {tr("Fungsi & Tujuan Tool Ini", "What This Tool Does & Goal")}
          </h3>
          <div className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <p>
              <strong className="text-slate-900">
                {tr("Cara kerja:", "Scope:")}
              </strong>{" "}
              {content.whatItDoes}
            </p>
            <p>
              <strong className="text-slate-900">
                {tr("Tujuan utama:", "Primary goal:")}
              </strong>{" "}
              {content.goal}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-900 flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-700 shrink-0" />
            {tr("Keterbatasan (Batas Wajar)", "Limitations")}
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed list-disc pl-4">
            {content.limitations.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-900 flex items-center gap-1.5">
            <ClipboardList className="w-3.5 h-3.5 text-slate-700 shrink-0" />
            {tr("PR Anda Selanjutnya", "Your Homework Next")}
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed list-decimal pl-4">
            {content.homework.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recommended Next Tools */}
      {content.nextTools.length > 0 && (
        <nav
          aria-label={tr("Rekomendasi Tool Selanjutnya", "Recommended Next Tools")}
          className="pt-4 border-t border-slate-100 space-y-3"
        >
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-700">
            {tr("Lanjutkan Ke Tool Berikutnya", "Recommended Next Step")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {content.nextTools.map((rec) => {
              const targetSeo = getPageSeoByModule(rec.id);
              const targetLabel = isEn
                ? targetSeo.en.breadcrumbName
                : targetSeo.idLang.breadcrumbName;
              return (
                <a
                  key={rec.id}
                  href={targetSeo.path}
                  onClick={(e) => handleLinkClick(e, rec.id)}
                  className="group flex items-start justify-between gap-3 rounded-md border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 px-4 py-3 transition-colors"
                >
                  <div className="min-w-0 space-y-0.5">
                    <span className="text-sm font-semibold text-slate-900 group-hover:text-emerald-800 block">
                      {targetLabel}
                    </span>
                    <span className="text-xs text-slate-600 leading-relaxed block">
                      {rec.reason}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </section>
  );
};
