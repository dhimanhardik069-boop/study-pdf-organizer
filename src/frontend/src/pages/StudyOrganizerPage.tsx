import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BookOpen, ChevronDown, Search, Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { SubjectColumn } from "../components/SubjectColumn";
import { UploadModal } from "../components/UploadModal";
import { useAllPdfsGrouped } from "../hooks/usePdfs";
import { SUBJECTS, type Subject } from "../types";

export function StudyOrganizerPage() {
  const [uploadOpen, setUploadOpen] = useState(false);
  const [defaultSubject, setDefaultSubject] = useState<Subject | undefined>();
  const [search, setSearch] = useState("");
  const [filterSubject, setFilterSubject] = useState<Subject | "">("");
  const [filterDropOpen, setFilterDropOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  const { data: grouped, isLoading, error } = useAllPdfsGrouped();

  const openUpload = (subject?: Subject) => {
    setDefaultSubject(subject);
    setUploadOpen(true);
  };

  const visibleSubjects = filterSubject
    ? SUBJECTS.filter((s) => s.value === filterSubject)
    : SUBJECTS;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-border bg-card shadow-sm">
        <div className="mx-auto flex max-w-[1600px] items-center gap-4 px-4 py-3">
          {/* Brand */}
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <BookOpen className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="min-w-0">
              <span className="block font-display font-bold text-foreground text-base leading-tight truncate">
                Study PDF Organizer
              </span>
              <span className="block text-[11px] text-muted-foreground leading-tight hidden sm:block">
                10 subjects, one organized place
              </span>
            </div>
          </div>

          {/* Search */}
          <div className="relative flex-1 max-w-md mx-2 hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              data-ocid="header.search_input"
              placeholder="Search PDFs…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-background border-input text-sm"
            />
            {search && (
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {/* Subject filter */}
            <div ref={filterRef} className="relative hidden sm:block">
              <Button
                type="button"
                variant="outline"
                size="sm"
                data-ocid="header.subject_filter"
                className="gap-1.5 text-sm"
                onClick={() => setFilterDropOpen((o) => !o)}
              >
                {filterSubject
                  ? SUBJECTS.find((s) => s.value === filterSubject)?.label
                  : "All Subjects"}
                <ChevronDown className="h-3.5 w-3.5" />
              </Button>
              {filterDropOpen && (
                <div
                  data-ocid="header.subject_filter.dropdown_menu"
                  className="absolute right-0 top-full mt-1 z-30 min-w-44 rounded-lg border border-border bg-card shadow-lg py-1"
                >
                  <button
                    type="button"
                    className="w-full text-left px-3 py-1.5 text-sm hover:bg-muted transition-colors"
                    onClick={() => {
                      setFilterSubject("");
                      setFilterDropOpen(false);
                    }}
                  >
                    All Subjects
                  </button>
                  {SUBJECTS.map((s) => (
                    <button
                      type="button"
                      key={s.value}
                      className="w-full text-left px-3 py-1.5 text-sm hover:bg-muted transition-colors flex items-center gap-2"
                      onClick={() => {
                        setFilterSubject(s.value);
                        setFilterDropOpen(false);
                      }}
                    >
                      <span>{s.icon}</span>
                      {s.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Upload CTA */}
            <Button
              type="button"
              data-ocid="header.upload_button"
              size="sm"
              className="gap-1.5 font-display font-semibold"
              onClick={() => openUpload()}
            >
              <Upload className="h-4 w-4" />
              <span className="hidden sm:inline">Upload PDF</span>
              <span className="sm:hidden">Upload</span>
            </Button>
          </div>
        </div>

        {/* Mobile search row */}
        <div className="md:hidden px-4 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              data-ocid="header.search_input_mobile"
              placeholder="Search PDFs…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-background border-input text-sm"
            />
          </div>
        </div>

        {/* Active filters */}
        {(search || filterSubject) && (
          <div className="px-4 pb-2 flex items-center gap-2 flex-wrap">
            {search && (
              <Badge variant="secondary" className="gap-1 text-xs">
                Search: &quot;{search}&quot;
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search filter"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {filterSubject && (
              <Badge variant="secondary" className="gap-1 text-xs">
                {SUBJECTS.find((s) => s.value === filterSubject)?.label}
                <button
                  type="button"
                  onClick={() => setFilterSubject("")}
                  aria-label="Clear subject filter"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
          </div>
        )}
      </header>

      {/* Column area */}
      <main className="flex-1 overflow-x-auto">
        <div
          data-ocid="columns.list"
          className="flex gap-3 p-4 min-w-max lg:min-w-0 lg:grid lg:grid-cols-5 xl:grid-cols-10 items-start"
          style={{ minHeight: "calc(100vh - 64px)" }}
        >
          {visibleSubjects.map((subject, idx) => (
            <SubjectColumn
              key={subject.value}
              subject={subject}
              pdfs={grouped?.[subject.value] ?? []}
              isLoading={isLoading}
              error={error ? String(error) : null}
              search={search}
              index={idx}
              onUploadClick={() => openUpload(subject.value)}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/40 py-3 px-4 text-center">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : "",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      {/* Upload modal */}
      <UploadModal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        defaultSubject={defaultSubject}
      />
    </div>
  );
}
