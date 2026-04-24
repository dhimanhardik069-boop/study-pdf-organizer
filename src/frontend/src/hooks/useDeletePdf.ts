import { useActor } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { createActor } from "../backend";

interface DeleteState {
  isDeleting: boolean;
  error: string | null;
}

export function useDeletePdf() {
  const qc = useQueryClient();
  const { actor } = useActor(createActor);
  const [state, setState] = useState<DeleteState>({
    isDeleting: false,
    error: null,
  });

  const deletePdf = useCallback(
    async (id: bigint): Promise<boolean> => {
      if (!actor) {
        setState({ isDeleting: false, error: "Not connected to backend" });
        return false;
      }

      setState({ isDeleting: true, error: null });

      try {
        const success = await actor.deletePdf(id);

        if (!success) {
          setState({ isDeleting: false, error: "Failed to delete PDF" });
          return false;
        }

        await qc.invalidateQueries({ queryKey: ["pdfs-grouped"] });
        setState({ isDeleting: false, error: null });
        return true;
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Delete failed";
        setState({ isDeleting: false, error: msg });
        return false;
      }
    },
    [actor, qc],
  );

  const resetError = useCallback(() => {
    setState((s) => ({ ...s, error: null }));
  }, []);

  return { ...state, deletePdf, resetError };
}
