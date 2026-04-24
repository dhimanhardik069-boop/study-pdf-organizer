import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@caffeineai/core-infrastructure";
import { Download, FileText, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { createActor } from "../backend";
import { useDeletePdf } from "../hooks/useDeletePdf";
import { type PdfFile, formatDate, formatFileSize } from "../types";
import type { SubjectMeta } from "../types";
import { ConfirmDialog } from "./ConfirmDialog";
import { ErrorMessage } from "./ErrorMessage";

interface SubjectColumnProps {
  subject: SubjectMeta;
  pdfs: PdfFile[];
  isLoading: boolean;
  error: string | null;
  search: string;
  index: number;
  onUploadClick: () => void;
}

export function SubjectColumn({
  subject,
  pdfs,
  isLoading,
  error,
  search,
  index,
  onUploadClick,
}: SubjectColumnProps) {
  const [deleteTarget, setDeleteTarget] = useState<bigint | null>(null);
  const { deletePdf, isDeleting } = useDeletePdf();
  const { actor } = useActor(createActor);

  const filtered = search
    ? pdfs.filter((p) =>
        p.filename.toLowerCase().includes(search.toLowerCase()),
      )
    : pdfs;

  const handleDelete = async () => {
    if (deleteTarget === null) return;
    const ok = await deletePdf(deleteTarget);
    if (ok) toast.success("PDF deleted");
    else toast.error("Failed to delete PDF");
    setDeleteTarget(null);
  };

  const handleDownload = async (pdf: PdfFile) => {
    try {
      let url = pdf.downloadUrl;
      if (!url && actor) {
        const fetchedUrl = await actor.getPdfDownloadUrl(pdf.id);
        if (fetchedUrl) {
          url = fetchedUrl;
        }
      }
      if (!url) {
        toast.info("Download URL not available");
        return;
      }
      const a = document.createElement("a");
      a.href = url;
      a.download = `${pdf.filename}.pdf`;
      a.click();
    } catch {
      toast.error("Failed to get download URL");
    }
  };

  return (
    <div
      data-ocid={`column.${index + 1}`}
      className="flex flex-col w-[200px] lg:w-auto min-w-0 rounded-xl border border-border bg-card shadow-sm overflow-hidden"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      {/* Column header */}
      <div
        className={`subject-stripe ${subject.stripeClass} px-3 py-2.5 bg-muted/30`}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-base shrink-0">{subject.icon}</span>
          <span className="font-display font-bold text-sm text-foreground truncate">
            {subject.label}
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <span className="text-[11px] text-muted-foreground">
            {filtered.length} file{filtered.length !== 1 ? "s" : ""}
          </span>
          <button
            type="button"
            data-ocid={`column.${index + 1}.add_button`}
            onClick={onUploadClick}
            className="flex items-center justify-center h-5 w-5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
            aria-label={`Add PDF to ${subject.label}`}
          >
            <Plus className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* PDF list */}
      <div className="flex flex-col gap-0 divide-y divide-border/60 flex-1 overflow-y-auto max-h-[60vh]">
        {isLoading ? (
          <div className="p-2 flex flex-col gap-2">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-12 w-full rounded-lg" />
            ))}
          </div>
        ) : error ? (
          <div className="p-2">
            <ErrorMessage message={error} className="text-xs py-3 px-2" />
          </div>
        ) : filtered.length === 0 ? (
          <div
            data-ocid={`column.${index + 1}.empty_state`}
            className="flex flex-col items-center justify-center gap-2 py-6 px-3 text-center"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
              <FileText className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground leading-snug">
              {search ? "No matches found" : "No PDFs yet"}
            </p>
            {!search && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-6 text-xs px-2"
                onClick={onUploadClick}
                data-ocid={`column.${index + 1}.empty_state.upload_button`}
              >
                Add PDF
              </Button>
            )}
          </div>
        ) : (
          filtered.map((pdf, pdfIdx) => (
            <PdfRow
              key={String(pdf.id)}
              pdf={pdf}
              index={pdfIdx}
              colIndex={index}
              onDelete={() => setDeleteTarget(pdf.id)}
              onDownload={() => handleDownload(pdf)}
            />
          ))
        )}
      </div>

      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete PDF?"
        description="This will permanently remove the file from this subject."
        confirmLabel={isDeleting ? "Deleting…" : "Delete"}
        destructive
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

interface PdfRowProps {
  pdf: PdfFile;
  index: number;
  colIndex: number;
  onDelete: () => void;
  onDownload: () => void;
}

function PdfRow({ pdf, index, colIndex, onDelete, onDownload }: PdfRowProps) {
  return (
    <div
      data-ocid={`column.${colIndex + 1}.item.${index + 1}`}
      className="group flex flex-col gap-0.5 px-2.5 py-2 hover:bg-muted/40 transition-colors"
    >
      <p
        className="text-xs font-medium text-foreground leading-snug truncate"
        title={pdf.filename}
      >
        {pdf.filename}
      </p>
      <div className="flex items-center justify-between gap-1 mt-0.5">
        <span className="text-[10px] text-muted-foreground shrink-0">
          {formatFileSize(pdf.fileSize)} · {formatDate(pdf.uploadedAt)}
        </span>
        <div className="flex items-center gap-0.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            data-ocid={`column.${colIndex + 1}.download_button.${index + 1}`}
            onClick={onDownload}
            className="flex h-5 w-5 items-center justify-center rounded text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
            aria-label="Download PDF"
          >
            <Download className="h-3 w-3" />
          </button>
          <button
            type="button"
            data-ocid={`column.${colIndex + 1}.delete_button.${index + 1}`}
            onClick={onDelete}
            className="flex h-5 w-5 items-center justify-center rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
            aria-label="Delete PDF"
          >
            <Trash2 className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
