export type AiThreadCategory =
  | "niche-validation"
  | "micro-tool"
  | "adsense-legal"
  | "content-silo"
  | "serp-ai-risk"
  | "general";

export type AiThreadReviewState = "pending" | "synthesized" | "decided";

export type AiProviderKey =
  | "gemini"
  | "chatgpt"
  | "claude"
  | "grok"
  | "qwen"
  | "perplexity"
  | "other";

export interface DomainAiThread {
  id: string;
  ownerId: string;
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
  createdAtIso: string;
  updatedAtIso: string;
}

export interface ConsultationMessage {
  id: string;
  ownerId: string;
  role: "user" | "gemini";
  content: string;
  createdAtIso: string;
}
