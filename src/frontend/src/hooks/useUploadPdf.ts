import { useActor } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { ExternalBlob, createActor } from "../backend";
import { SUBJECTS, type Subject } from "../types";

interface UploadState {
  isUploading: boolean;
  progress: number;
  error: string | null;
}

export function useUploadPdf() {
  const qc = useQueryClient();
  const { actor } = useActor(createActor);
  const [state, setState] = useState<UploadState>({
    isUploading: false,
    progress: 0,
    error: null,
  });

  const upload = useCallback(
    async (file: File, subject: Subject): Promise<boolean> => {
      if (!actor) {
        setState({
          isUploading: false,
          progress: 0,
          error: "Not connected to backend",
        });
        return false;
      }

      setState({ isUploading: true, progress: 0, error: null });

      try {
        const subjectMeta = SUBJECTS.find((s) => s.value === subject);
        if (!subjectMeta) throw new Error("Invalid subject");

        const arrayBuffer = await file.arrayBuffer();
        const bytes = new Uint8Array(arrayBuffer);

        const blob = ExternalBlob.fromBytes(bytes).withUploadProgress(
          (percentage) => {
            setState((s) => ({ ...s, progress: Math.round(percentage) }));
          },
        );

        const cleanName = file.name.replace(/\.pdf$/i, "");
        const result = await actor.uploadPdf(
          cleanName,
          subjectMeta.backendValue,
          BigInt(file.size),
          blob,
        );

        if (result.__kind__ === "err") {
          setState({ isUploading: false, progress: 0, error: result.err });
          return false;
        }

        setState({ isUploading: false, progress: 100, error: null });
        qc.invalidateQueries({ queryKey: ["pdfs", subject] });
        qc.invalidateQueries({ queryKey: ["pdfs-grouped"] });
        return true;
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Upload failed";
        setState({ isUploading: false, progress: 0, error: msg });
        return false;
      }
    },
    [actor, qc],
  );

  const resetError = useCallback(() => {
    setState((s) => ({ ...s, error: null }));
  }, []);

  return { ...state, upload, resetError };
}
