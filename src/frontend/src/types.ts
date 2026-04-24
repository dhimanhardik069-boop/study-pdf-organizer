import { Subject as BackendSubject } from "./backend";

// Re-export the backend Subject enum so all frontend code uses the real values
export { Subject as BackendSubject } from "./backend";
export type Subject =
  | "Chemistry"
  | "Physics"
  | "Biology"
  | "History"
  | "Civics"
  | "Geography"
  | "Computer"
  | "Hindi"
  | "EnglishLanguage"
  | "EnglishLiterature";

export interface SubjectMeta {
  value: Subject;
  label: string;
  icon: string;
  stripeClass: string;
  colorHex: string;
  backendValue: BackendSubject;
}

export const SUBJECTS: SubjectMeta[] = [
  {
    value: "Chemistry",
    label: "Chemistry",
    icon: "🧪",
    stripeClass: "subject-stripe-chemistry",
    colorHex: "oklch(0.65 0.2 240)",
    backendValue: BackendSubject.Chemistry,
  },
  {
    value: "Physics",
    label: "Physics",
    icon: "⚛️",
    stripeClass: "subject-stripe-physics",
    colorHex: "oklch(0.58 0.22 290)",
    backendValue: BackendSubject.Physics,
  },
  {
    value: "Biology",
    label: "Biology",
    icon: "🌿",
    stripeClass: "subject-stripe-biology",
    colorHex: "oklch(0.6 0.18 145)",
    backendValue: BackendSubject.Biology,
  },
  {
    value: "History",
    label: "History",
    icon: "🏛️",
    stripeClass: "subject-stripe-history",
    colorHex: "oklch(0.68 0.15 45)",
    backendValue: BackendSubject.History,
  },
  {
    value: "Civics",
    label: "Civics",
    icon: "⚖️",
    stripeClass: "subject-stripe-civics",
    colorHex: "oklch(0.55 0.16 15)",
    backendValue: BackendSubject.Civics,
  },
  {
    value: "Geography",
    label: "Geography",
    icon: "🌍",
    stripeClass: "subject-stripe-geography",
    colorHex: "oklch(0.62 0.12 80)",
    backendValue: BackendSubject.Geography,
  },
  {
    value: "Computer",
    label: "Computer",
    icon: "💻",
    stripeClass: "subject-stripe-computer",
    colorHex: "oklch(0.52 0.18 300)",
    backendValue: BackendSubject.Computer,
  },
  {
    value: "Hindi",
    label: "Hindi",
    icon: "📖",
    stripeClass: "subject-stripe-hindi",
    colorHex: "oklch(0.65 0.19 30)",
    backendValue: BackendSubject.Hindi,
  },
  {
    value: "EnglishLanguage",
    label: "English Language",
    icon: "📝",
    stripeClass: "subject-stripe-english-lang",
    colorHex: "oklch(0.58 0.14 200)",
    backendValue: BackendSubject.EnglishLanguage,
  },
  {
    value: "EnglishLiterature",
    label: "English Literature",
    icon: "📚",
    stripeClass: "subject-stripe-english-lit",
    colorHex: "oklch(0.6 0.16 280)",
    backendValue: BackendSubject.EnglishLiterature,
  },
];

export interface PdfFile {
  id: bigint;
  filename: string;
  subject: Subject;
  fileSize: bigint;
  uploadedAt: bigint;
  downloadUrl: string;
}

export function formatFileSize(bytes: bigint): string {
  const n = Number(bytes);
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatDate(ts: bigint): string {
  // Backend stores nanoseconds, convert to ms
  const ms = Number(ts / BigInt(1_000_000));
  return new Date(ms).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
