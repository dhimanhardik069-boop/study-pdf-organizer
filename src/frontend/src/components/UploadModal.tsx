import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileText, Upload, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import { useUploadPdf } from "../hooks/useUploadPdf";
import { SUBJECTS, type Subject } from "../types";

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
  defaultSubject?: Subject;
}

export function UploadModal({
  open,
  onClose,
  defaultSubject,
}: UploadModalProps) {
  const [selectedSubject, setSelectedSubject] = useState<Subject | "">(
    defaultSubject ?? "",
  );
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { upload, isUploading, progress, error, resetError } = useUploadPdf();

  const handleClose = () => {
    if (isUploading) return;
    setSelectedFile(null);
    setSelectedSubject(defaultSubject ?? "");
    resetError();
    onClose();
  };

  const handleFileSelect = useCallback((file: File) => {
    if (!file.name.toLowerCase().endsWith(".pdf")) {
      toast.error("Only PDF files are supported");
      return;
    }
    setSelectedFile(file);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFileSelect(file);
    },
    [handleFileSelect],
  );

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleUpload = async () => {
    if (!selectedFile || !selectedSubject) return;
    const subjectLabel =
      SUBJECTS.find((s) => s.value === selectedSubject)?.label ??
      selectedSubject;
    const ok = await upload(selectedFile, selectedSubject as Subject);
    if (ok) {
      toast.success(`"${selectedFile.name}" uploaded to ${subjectLabel}`);
      setSelectedFile(null);
      setSelectedSubject(defaultSubject ?? "");
      onClose();
    }
  };

  const canUpload = !!selectedFile && !!selectedSubject && !isUploading;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent
        data-ocid="upload.dialog"
        className="sm:max-w-md"
        onEscapeKeyDown={handleClose}
      >
        <DialogHeader>
          <DialogTitle className="font-display flex items-center gap-2">
            <Upload className="h-5 w-5 text-primary" />
            Upload PDF
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4 pt-1">
          {/* Subject selector */}
          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="subject-select"
              className="font-display text-sm font-semibold"
            >
              Subject
            </Label>
            <Select
              value={selectedSubject}
              onValueChange={(v) => setSelectedSubject(v as Subject)}
            >
              <SelectTrigger
                id="subject-select"
                data-ocid="upload.subject_select"
                className="w-full"
              >
                <SelectValue placeholder="Select a subject…" />
              </SelectTrigger>
              <SelectContent>
                {SUBJECTS.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    <span className="flex items-center gap-2">
                      <span>{s.icon}</span>
                      <span>{s.label}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Drop zone */}
          <button
            type="button"
            data-ocid="upload.dropzone"
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`relative w-full flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 cursor-pointer transition-colors
              ${dragOver ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/30"}
              ${selectedFile ? "bg-muted/30 border-primary/40" : ""}`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              className="sr-only"
              onChange={handleFileInputChange}
              data-ocid="upload.file_input"
            />
            {selectedFile ? (
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground truncate max-w-[240px]">
                    {selectedFile.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {(selectedFile.size / (1024 * 1024)).toFixed(1)} MB
                  </p>
                </div>
                <button
                  type="button"
                  className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-muted hover:bg-muted-foreground/20 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedFile(null);
                  }}
                  aria-label="Remove selected file"
                  data-ocid="upload.remove_file_button"
                >
                  <X className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              </div>
            ) : (
              <>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Upload className="h-6 w-6 text-primary" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-foreground">
                    Drag & drop a PDF here
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    or click to browse files
                  </p>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  PDF files only
                </p>
              </>
            )}
          </button>
          {isUploading && (
            <div
              data-ocid="upload.loading_state"
              className="flex flex-col gap-1.5"
            >
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Uploading…</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <p
              data-ocid="upload.error_state"
              className="text-xs text-destructive bg-destructive/5 rounded-lg px-3 py-2 border border-destructive/20"
            >
              {error}
            </p>
          )}

          {/* Actions */}
          <div className="flex gap-2 justify-end pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isUploading}
              data-ocid="upload.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleUpload}
              disabled={!canUpload}
              data-ocid="upload.submit_button"
              className="gap-2"
            >
              <Upload className="h-4 w-4" />
              {isUploading ? "Uploading…" : "Upload PDF"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
