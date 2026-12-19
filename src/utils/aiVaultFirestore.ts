import {
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  limit,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
} from "../firebase";
import type {
  AiThreadCategory,
  AiThreadReviewState,
  ConsultationMessage,
  DomainAiThread,
} from "../types/aiVault";

const THREADS_COLLECTION = "domain_ai_threads";

const VALID_CATEGORIES = new Set<AiThreadCategory>([
  "niche-validation",
  "micro-tool",
  "adsense-legal",
  "content-silo",
  "serp-ai-risk",
  "general",
]);

const VALID_REVIEW_STATES = new Set<AiThreadReviewState>([
  "pending",
  "synthesized",
  "decided",
]);

function timestampToIso(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (
    val &&
    typeof val === "object" &&
    "toDate" in val &&
    typeof (val as { toDate: () => Date }).toDate === "function"
  ) {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof val === "string") return val;
  return new Date().toISOString();
}

export function generateSafeFirestoreId(prefix: string): string {
  const cleanPrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 12) || "id";
  const rand = Math.random().toString(36).slice(2, 10);
  return `${cleanPrefix}_${Date.now()}_${rand}`.slice(0, 64);
}

function clampString(value: string, maxLen: number): string {
  return value.length > maxLen ? value.slice(0, maxLen) : value;
}

function sanitizeTags(tags: string[]): string[] {
  return tags
    .map((t) => clampString(t.trim(), 40))
    .filter(Boolean)
    .slice(0, 8);
}

export interface ThreadInputPayload {
  domain: string;
  title: string;
  promptText: string;
  category: AiThreadCategory;
  reviewState: AiThreadReviewState;
  tags: string[];
  answerGemini: string;
  answerChatgpt: string;
  answerClaude: string;
  answerGrok: string;
  answerQwen: string;
  answerPerplexity: string;
  answerOther: string;
  geminiSynthesis: string;
  personalNotes: string;
}

function normalizePayload(payload: ThreadInputPayload) {
  const domain = clampString(payload.domain.trim().toLowerCase(), 253);
  const title = clampString(payload.title.trim(), 200);
  if (domain.length < 3) {
    throw new Error("Domain minimal 3 karakter.");
  }
  if (title.length < 1) {
    throw new Error("Judul topik riset wajib diisi.");
  }

  return {
    domain,
    title,
    promptText: clampString(payload.promptText, 20000),
    category: VALID_CATEGORIES.has(payload.category)
      ? payload.category
      : "general",
    reviewState: VALID_REVIEW_STATES.has(payload.reviewState)
      ? payload.reviewState
      : "pending",
    tags: sanitizeTags(payload.tags),
    answerGemini: clampString(payload.answerGemini, 50000),
    answerChatgpt: clampString(payload.answerChatgpt, 50000),
    answerClaude: clampString(payload.answerClaude, 50000),
    answerGrok: clampString(payload.answerGrok, 50000),
    answerQwen: clampString(payload.answerQwen, 50000),
    answerPerplexity: clampString(payload.answerPerplexity, 50000),
    answerOther: clampString(payload.answerOther, 50000),
    geminiSynthesis: clampString(payload.geminiSynthesis, 40000),
    personalNotes: clampString(payload.personalNotes, 30000),
  };
}

export async function loadUserThreads(): Promise<DomainAiThread[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];

  try {
    const q = query(
      collection(db, THREADS_COLLECTION),
      where("ownerId", "==", uid),
      limit(300)
    );
    const snap = await getDocs(q);
    const items: DomainAiThread[] = snap.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        ownerId: String(data.ownerId ?? uid),
        domain: String(data.domain ?? ""),
        title: String(data.title ?? ""),
        promptText: String(data.promptText ?? ""),
        category: VALID_CATEGORIES.has(data.category as AiThreadCategory)
          ? (data.category as AiThreadCategory)
          : "general",
        reviewState: VALID_REVIEW_STATES.has(
          data.reviewState as AiThreadReviewState
        )
          ? (data.reviewState as AiThreadReviewState)
          : "pending",
        tags: Array.isArray(data.tags)
          ? data.tags.filter((t): t is string => typeof t === "string")
          : [],
        answerGemini: String(data.answerGemini ?? ""),
        answerChatgpt: String(data.answerChatgpt ?? ""),
        answerClaude: String(data.answerClaude ?? ""),
        answerGrok: String(data.answerGrok ?? ""),
        answerQwen: String(data.answerQwen ?? ""),
        answerPerplexity: String(data.answerPerplexity ?? ""),
        answerOther: String(data.answerOther ?? ""),
        geminiSynthesis: String(data.geminiSynthesis ?? ""),
        personalNotes: String(data.personalNotes ?? ""),
        createdAtIso: timestampToIso(data.createdAt),
        updatedAtIso: timestampToIso(data.updatedAt),
      };
    });
    return items.sort(
      (a, b) =>
        new Date(b.updatedAtIso).getTime() - new Date(a.updatedAtIso).getTime()
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, THREADS_COLLECTION);
  }
}

export async function createDomainThread(
  payload: ThreadInputPayload
): Promise<DomainAiThread> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error("Silakan masuk dengan Google terlebih dahulu.");
  }

  const normalized = normalizePayload(payload);
  const threadId = generateSafeFirestoreId("th");
  const path = `${THREADS_COLLECTION}/${threadId}`;

  try {
    await setDoc(doc(db, THREADS_COLLECTION, threadId), {
      ownerId: uid,
      ...normalized,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    const nowIso = new Date().toISOString();
    return {
      id: threadId,
      ownerId: uid,
      ...normalized,
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateDomainThread(
  threadId: string,
  payload: ThreadInputPayload
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error("Silakan masuk dengan Google terlebih dahulu.");
  }

  const normalized = normalizePayload(payload);
  const path = `${THREADS_COLLECTION}/${threadId}`;

  try {
    await updateDoc(doc(db, THREADS_COLLECTION, threadId), {
      ...normalized,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteDomainThread(threadId: string): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error("Silakan masuk dengan Google terlebih dahulu.");
  }
  const path = `${THREADS_COLLECTION}/${threadId}`;
  try {
    // Also clean up consultations subcollection messages first (bounded read)
    const msgCol = `${THREADS_COLLECTION}/${threadId}/consultations`;
    const msgSnap = await getDocs(
      query(
        collection(db, msgCol),
        where("ownerId", "==", uid),
        limit(100)
      )
    );
    for (const m of msgSnap.docs) {
      await deleteDoc(doc(db, msgCol, m.id));
    }
    await deleteDoc(doc(db, THREADS_COLLECTION, threadId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function loadThreadConsultations(
  threadId: string
): Promise<ConsultationMessage[]> {
  const uid = auth.currentUser?.uid;
  if (!uid || !threadId) return [];

  const path = `${THREADS_COLLECTION}/${threadId}/consultations`;
  try {
    const q = query(
      collection(db, path),
      where("ownerId", "==", uid),
      limit(100)
    );
    const snap = await getDocs(q);
    const msgs: ConsultationMessage[] = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ownerId: String(data.ownerId ?? uid),
        role: data.role === "gemini" ? "gemini" : "user",
        content: String(data.content ?? ""),
        createdAtIso: timestampToIso(data.createdAt),
      };
    });
    return msgs.sort(
      (a, b) =>
        new Date(a.createdAtIso).getTime() - new Date(b.createdAtIso).getTime()
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addConsultationMessage(
  threadId: string,
  role: "user" | "gemini",
  content: string
): Promise<ConsultationMessage> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error("Silakan masuk dengan Google terlebih dahulu.");
  }

  const trimmed = clampString(content.trim(), 30000);
  if (!trimmed) {
    throw new Error("Isi pesan konsultasi tidak boleh kosong.");
  }

  const msgId = generateSafeFirestoreId(role === "gemini" ? "gm" : "us");
  const path = `${THREADS_COLLECTION}/${threadId}/consultations/${msgId}`;
  try {
    await setDoc(doc(db, `${THREADS_COLLECTION}/${threadId}/consultations`, msgId), {
      ownerId: uid,
      role,
      content: trimmed,
      createdAt: serverTimestamp(),
    });
    return {
      id: msgId,
      ownerId: uid,
      role,
      content: trimmed,
      createdAtIso: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export const ALLOWED_EMAILS_COLLECTION = "allowed_emails";

export const EMAIL_REGEX = /^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/;

export const CORE_ADMIN_EMAILS: readonly string[] = [
  "roy.wikan@gmail.com",
  "gdrives.dua@gmail.com",
  "mbaktutuk@gmail.com",
  "contoh.alamat.email.kita@gmail.com",
  "webdevelop.web.id@gmail.com",
  "fastervideogenerator@gmail.com",
  "tewaspak@gmail.com",
  "minixsrv@gmail.com",
  "medicine.dukun@gmail.com",
  "enggakaman@gmail.com",
  "x8server@gmail.com",
];

const CORE_ADMIN_SET = new Set<string>(CORE_ADMIN_EMAILS);

export function isCoreAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return CORE_ADMIN_SET.has(email.trim().toLowerCase());
}

export interface AllowedEmailEntry {
  email: string;
  note: string;
  addedBy: string;
  addedByUid: string;
  createdAtIso: string;
}

export async function loadAllowedEmails(): Promise<AllowedEmailEntry[]> {
  const user = auth.currentUser;
  if (!user) return [];

  try {
    const q = query(collection(db, ALLOWED_EMAILS_COLLECTION), limit(200));
    const snap = await getDocs(q);
    const items: AllowedEmailEntry[] = snap.docs.map((d) => {
      const data = d.data();
      return {
        email: String(data.email ?? d.id).toLowerCase(),
        note: String(data.note ?? ""),
        addedBy: String(data.addedBy ?? ""),
        addedByUid: String(data.addedByUid ?? ""),
        createdAtIso: timestampToIso(data.createdAt),
      };
    });
    return items.sort(
      (a, b) =>
        new Date(b.createdAtIso).getTime() - new Date(a.createdAtIso).getTime()
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, ALLOWED_EMAILS_COLLECTION);
  }
}

export async function addAllowedEmail(
  rawEmail: string,
  rawNote = ""
): Promise<AllowedEmailEntry> {
  const user = auth.currentUser;
  if (!user || !user.email) {
    throw new Error("Silakan masuk dengan akun admin terlebih dahulu.");
  }

  const email = clampString(rawEmail.trim().toLowerCase(), 254);
  if (!EMAIL_REGEX.test(email) || email.length < 5) {
    throw new Error("Format alamat email tidak valid.");
  }
  if (CORE_ADMIN_SET.has(email)) {
    throw new Error("Email ini sudah terdaftar sebagai Admin Inti.");
  }

  const note = clampString(rawNote.trim(), 120);
  const addedBy = clampString(user.email.trim().toLowerCase(), 254);
  const path = `${ALLOWED_EMAILS_COLLECTION}/${email}`;

  try {
    await setDoc(doc(db, ALLOWED_EMAILS_COLLECTION, email), {
      email,
      note,
      addedBy,
      addedByUid: user.uid,
      createdAt: serverTimestamp(),
    });
    return {
      email,
      note,
      addedBy,
      addedByUid: user.uid,
      createdAtIso: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeAllowedEmail(rawEmail: string): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Silakan masuk dengan akun admin terlebih dahulu.");
  }

  const email = rawEmail.trim().toLowerCase();
  if (!EMAIL_REGEX.test(email)) {
    throw new Error("Format alamat email tidak valid.");
  }
  if (CORE_ADMIN_SET.has(email)) {
    throw new Error("Admin Inti tidak dapat dihapus dari GUI.");
  }

  const path = `${ALLOWED_EMAILS_COLLECTION}/${email}`;
  try {
    await deleteDoc(doc(db, ALLOWED_EMAILS_COLLECTION, email));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

