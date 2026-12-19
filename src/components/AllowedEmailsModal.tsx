import React, { useEffect, useState } from "react";
import {
  X,
  ShieldCheck,
  UserPlus,
  Trash2,
  RefreshCw,
  Lock,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import {
  addAllowedEmail,
  CORE_ADMIN_EMAILS,
  EMAIL_REGEX,
  loadAllowedEmails,
  removeAllowedEmail,
  type AllowedEmailEntry,
} from "../utils/aiVaultFirestore";

const FIREBASE_RULES_CONSOLE_URL =
  "https://console.firebase.google.com/project/loyal-voyager-5skhn/firestore/databases/ai-studio-writingtool-92af251c-82e8-4e4f-991d-70625686f120/rules";

interface AllowedEmailsModalProps {
  open: boolean;
  onClose: () => void;
  currentEmail: string;
  isEn: boolean;
}

function isPermissionDeniedError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err ?? "");
  return (
    msg.toLowerCase().includes("permission-denied") ||
    msg.toLowerCase().includes("missing or insufficient permissions")
  );
}

export const AllowedEmailsModal: React.FC<AllowedEmailsModalProps> = ({
  open,
  onClose,
  currentEmail,
  isEn,
}) => {
  const tr = (idText: string, enText: string) => (isEn ? enText : idText);

  const [entries, setEntries] = useState<AllowedEmailEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deletingEmail, setDeletingEmail] = useState<string | null>(null);

  const [newEmail, setNewEmail] = useState("");
  const [newNote, setNewNote] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [rulesPublishNeeded, setRulesPublishNeeded] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const refreshList = async () => {
    setLoading(true);
    setErrorMsg(null);
    setRulesPublishNeeded(false);
    try {
      const loaded = await loadAllowedEmails();
      setEntries(loaded);
    } catch (err) {
      if (isPermissionDeniedError(err)) {
        setRulesPublishNeeded(true);
        setErrorMsg(
          tr(
            "Akses ditolak oleh aturan Firestore aktif. Pastikan isi terbaru firestore.rules sudah di-Publish di Firebase Console.",
            "Access denied by active Firestore rules. Please make sure the latest firestore.rules is published in Firebase Console."
          )
        );
      } else {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : tr("Gagal memuat daftar email.", "Failed to load allowed emails.")
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!open) return;
    setErrorMsg(null);
    setSuccessMsg(null);
    void refreshList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setRulesPublishNeeded(false);

    const normalized = newEmail.trim().toLowerCase();
    if (!EMAIL_REGEX.test(normalized)) {
      setErrorMsg(
        tr(
          "Masukkan alamat email Gmail/Google yang valid.",
          "Please enter a valid Gmail/Google email address."
        )
      );
      return;
    }
    if (CORE_ADMIN_EMAILS.includes(normalized)) {
      setErrorMsg(
        tr(
          "Email tersebut sudah terdaftar permanen sebagai Admin Inti.",
          "This email is already permanently listed as a Core Admin."
        )
      );
      return;
    }
    if (entries.some((item) => item.email === normalized)) {
      setErrorMsg(
        tr(
          "Email tersebut sudah ada di daftar akses tambahan.",
          "This email is already in the additional access list."
        )
      );
      return;
    }

    setSubmitting(true);
    try {
      const created = await addAllowedEmail(normalized, newNote);
      setEntries((prev) => [created, ...prev]);
      setNewEmail("");
      setNewNote("");
      setSuccessMsg(
        tr(
          `Akses diberikan ke ${created.email}.`,
          `Access granted to ${created.email}.`
        )
      );
    } catch (err) {
      if (isPermissionDeniedError(err)) {
        setRulesPublishNeeded(true);
        setErrorMsg(
          tr(
            "Gagal menyimpan karena firestore.rules terbaru belum di-Publish di Firebase Console.",
            "Failed to save because the latest firestore.rules is not yet published in Firebase Console."
          )
        );
      } else {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : tr("Gagal menambahkan email.", "Failed to add email.")
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleRemove = async (email: string) => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setRulesPublishNeeded(false);
    setDeletingEmail(email);
    try {
      await removeAllowedEmail(email);
      setEntries((prev) => prev.filter((item) => item.email !== email));
      setSuccessMsg(
        tr(`Akses untuk ${email} dicabut.`, `Access revoked for ${email}.`)
      );
    } catch (err) {
      if (isPermissionDeniedError(err)) {
        setRulesPublishNeeded(true);
        setErrorMsg(
          tr(
            "Gagal menghapus karena firestore.rules terbaru belum di-Publish di Firebase Console.",
            "Failed to remove because the latest firestore.rules is not yet published in Firebase Console."
          )
        );
      } else {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : tr("Gagal menghapus email.", "Failed to remove email.")
        );
      }
    } finally {
      setDeletingEmail(null);
    }
  };

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(isEn ? "en-US" : "id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={tr("Kelola Akses Email Firestore", "Manage Firestore Email Access")}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] flex flex-col bg-white border border-slate-200 rounded-lg shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-3 shrink-0">
          <div className="flex items-start gap-2.5 min-w-0">
            <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-slate-900">
                {tr("Kelola Akses Email Firestore", "Manage Firestore Email Access")}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {tr(
                  "Tambah atau cabut email Google yang boleh memakai Brankas Riset AI tanpa perlu edit kode Rules.",
                  "Grant or revoke Google emails allowed to use the AI Research Vault without editing Rules code."
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={tr("Tutup", "Close")}
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-md hover:bg-slate-100 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 min-h-0 overflow-y-auto p-5 space-y-5">
          {/* Add Email Form */}
          <form
            onSubmit={handleAdd}
            className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3"
          >
            <div className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
              <UserPlus className="w-3.5 h-3.5 text-emerald-700" />
              <span>{tr("Tambah Email Baru", "Add New Email")}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="nama@gmail.com"
                required
                maxLength={254}
                className="sm:col-span-6 px-3 py-2 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
              <input
                type="text"
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder={tr("Catatan singkat (opsional)", "Short note (optional)")}
                maxLength={120}
                className="sm:col-span-4 px-3 py-2 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
              <button
                type="submit"
                disabled={submitting}
                className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-md transition-colors disabled:opacity-60 whitespace-nowrap"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>{submitting ? "..." : tr("Tambah", "Add")}</span>
              </button>
            </div>

            {errorMsg && (
              <div className="flex flex-col gap-1.5 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
                {rulesPublishNeeded && (
                  <a
                    href={FIREBASE_RULES_CONSOLE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold underline ml-6 w-fit"
                  >
                    <span>
                      {tr("Buka Firebase Console — Rules", "Open Firebase Console — Rules")}
                    </span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            )}

            {successMsg && (
              <div className="flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}
          </form>

          {/* Dynamic Added Emails */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                {tr(
                  `Email Tambahan (${entries.length})`,
                  `Additional Emails (${entries.length})`
                )}
              </h3>
              <button
                type="button"
                onClick={refreshList}
                disabled={loading}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-emerald-700 disabled:opacity-50"
              >
                <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin" : ""}`} />
                <span>{tr("Muat Ulang", "Refresh")}</span>
              </button>
            </div>

            {loading && entries.length === 0 ? (
              <p className="text-xs text-slate-500 py-3">
                {tr("Memuat daftar email dari Firestore...", "Loading emails from Firestore...")}
              </p>
            ) : entries.length === 0 ? (
              <div className="rounded-md border border-dashed border-slate-300 px-4 py-4 text-xs text-slate-500 text-center">
                {tr(
                  "Belum ada email tambahan. Saat ini hanya 11 Admin Inti yang dapat mengakses Firestore.",
                  "No additional emails yet. Currently only the 11 Core Admins can access Firestore."
                )}
              </div>
            ) : (
              <ul className="divide-y divide-slate-200 border border-slate-200 rounded-md overflow-hidden">
                {entries.map((entry) => (
                  <li
                    key={entry.email}
                    className="px-3.5 py-2.5 bg-white flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-mono font-semibold text-slate-900 truncate">
                        {entry.email}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">
                        {entry.note ? `${entry.note} · ` : ""}
                        {tr("Ditambah", "Added")} {formatDate(entry.createdAtIso)}
                        {entry.addedBy ? ` ${tr("oleh", "by")} ${entry.addedBy}` : ""}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemove(entry.email)}
                      disabled={deletingEmail === entry.email}
                      title={tr("Cabut akses", "Revoke access")}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded transition-colors shrink-0 disabled:opacity-50"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>{tr("Hapus", "Remove")}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Core Admin Emails (Permanent, Cannot Be Removed via GUI) */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-slate-500" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                {tr(
                  `Admin Inti Permanen (${CORE_ADMIN_EMAILS.length})`,
                  `Permanent Core Admins (${CORE_ADMIN_EMAILS.length})`
                )}
              </h3>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              {tr(
                "Semua email ini memiliki hak mengelola daftar akses di atas dan tidak dapat dihapus melalui GUI agar Anda tidak terkunci keluar.",
                "All of these emails can manage the access list above and cannot be deleted from the GUI to prevent lockouts."
              )}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {CORE_ADMIN_EMAILS.map((email) => {
                const isMe = email === currentEmail.trim().toLowerCase();
                return (
                  <div
                    key={email}
                    className="px-2.5 py-1.5 rounded border border-slate-200 bg-slate-50 flex items-center justify-between gap-2 min-w-0"
                  >
                    <span className="font-mono text-[11px] text-slate-800 truncate">
                      {email}
                    </span>
                    {isMe && (
                      <span className="text-[10px] font-semibold text-emerald-700 shrink-0">
                        {tr("Anda", "You")}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <a
            href={FIREBASE_RULES_CONSOLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 hover:underline"
          >
            <span>{tr("Firebase Console — Rules", "Firebase Console — Rules")}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-md transition-colors"
          >
            {tr("Selesai", "Done")}
          </button>
        </div>
      </div>
    </div>
  );
};
