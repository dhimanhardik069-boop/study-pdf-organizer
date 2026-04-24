import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { type PdfInfo, createActor } from "../backend";
import { type PdfFile, SUBJECTS, type Subject } from "../types";

function pdfInfoToFile(info: PdfInfo): PdfFile {
  const subjectMeta = SUBJECTS.find((s) => s.backendValue === info.subject);
  return {
    id: info.id,
    filename: info.filename,
    subject: (subjectMeta?.value ?? "Chemistry") as Subject,
    fileSize: info.fileSize,
    uploadedAt: info.uploadedAt,
    downloadUrl: info.storageKey.getDirectURL(),
  };
}

export function usePdfsBySubject(subject: Subject) {
  const { actor, isFetching } = useActor(createActor);
  const subjectMeta = SUBJECTS.find((s) => s.value === subject);

  return useQuery<PdfFile[]>({
    queryKey: ["pdfs", subject],
    queryFn: async () => {
      if (!actor || !subjectMeta) return [];
      const results = await actor.listPdfsBySubject(subjectMeta.backendValue);
      return results.map(pdfInfoToFile);
    },
    enabled: !!actor && !isFetching && !!subjectMeta,
    staleTime: 30_000,
  });
}

export function useAllPdfsGrouped() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Record<Subject, PdfFile[]>>({
    queryKey: ["pdfs-grouped"],
    queryFn: async () => {
      if (!actor) return {} as Record<Subject, PdfFile[]>;
      const results = await Promise.all(
        SUBJECTS.map(async (s) => {
          const pdfs = await actor.listPdfsBySubject(s.backendValue);
          return { subject: s.value, pdfs: pdfs.map(pdfInfoToFile) };
        }),
      );
      const grouped = {} as Record<Subject, PdfFile[]>;
      for (const { subject, pdfs } of results) {
        grouped[subject as Subject] = pdfs;
      }
      return grouped;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function usePdfsStorage() {
  const qc = useQueryClient();
  const invalidate = (subject?: Subject) => {
    if (subject) {
      qc.invalidateQueries({ queryKey: ["pdfs", subject] });
    }
    qc.invalidateQueries({ queryKey: ["pdfs-grouped"] });
  };
  return { invalidate };
}
