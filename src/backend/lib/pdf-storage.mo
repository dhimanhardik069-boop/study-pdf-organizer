import List "mo:core/List";
import Text "mo:core/Text";
import Types "../types/pdf-storage";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type PdfList = List.List<Types.PdfEntry>;

  /// Returns all PDFs belonging to a given subject.
  public func listBySubject(pdfs : PdfList, subject : Types.Subject) : [Types.PdfInfo] {
    pdfs.filter(func(e) { e.subject == subject }).toArray();
  };

  /// Returns a single PDF entry by id, or null if not found.
  public func getById(pdfs : PdfList, id : Types.PdfId) : ?Types.PdfInfo {
    pdfs.find(func(e) { e.id == id });
  };

  /// Checks whether a filename already exists within a subject (duplicate guard).
  public func existsInSubject(pdfs : PdfList, subject : Types.Subject, filename : Text) : Bool {
    pdfs.find(func(e) { e.subject == subject and e.filename == filename }) != null;
  };

  /// Adds a new PDF entry, mutates pdfs in place, and returns the new entry.
  public func add(
    pdfs : PdfList,
    nextId : Nat,
    filename : Text,
    subject : Types.Subject,
    fileSize : Nat,
    blob : Storage.ExternalBlob,
    now : Int,
  ) : Types.PdfEntry {
    let entry : Types.PdfEntry = {
      id = nextId;
      filename;
      subject;
      fileSize;
      uploadedAt = now;
      storageKey = blob;
    };
    pdfs.add(entry);
    entry;
  };

  /// Removes a PDF entry by id. Returns true if an entry was removed.
  public func remove(pdfs : PdfList, id : Types.PdfId) : Bool {
    let found = pdfs.find(func(e) { e.id == id });
    switch (found) {
      case null false;
      case (?_) {
        let kept = pdfs.filter(func(e) { e.id != id });
        pdfs.clear();
        pdfs.append(kept);
        true;
      };
    };
  };

  /// Returns the direct download URL for a PDF blob.
  /// ExternalBlob encodes the URL as UTF-8 bytes.
  public func downloadUrl(blob : Storage.ExternalBlob) : Text {
    switch (blob.decodeUtf8()) {
      case (?url) url;
      case null "";
    };
  };
};
