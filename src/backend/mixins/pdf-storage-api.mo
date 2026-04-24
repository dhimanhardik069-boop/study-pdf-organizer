import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/pdf-storage";
import PdfLib "../lib/pdf-storage";
import Storage "mo:caffeineai-object-storage/Storage";

mixin (pdfs : List.List<Types.PdfEntry>) {
  var nextPdfId : Nat = 0;

  /// Upload a PDF with subject assignment.
  /// Returns #ok(id) on success, #err(message) if the filename is a duplicate in the subject.
  public func uploadPdf(
    filename : Text,
    subject : Types.Subject,
    fileSize : Nat,
    blob : Storage.ExternalBlob,
  ) : async { #ok : Types.PdfId; #err : Text } {
    if (PdfLib.existsInSubject(pdfs, subject, filename)) {
      return #err("A PDF with that filename already exists in this subject.");
    };
    let entry = PdfLib.add(pdfs, nextPdfId, filename, subject, fileSize, blob, Time.now());
    nextPdfId += 1;
    #ok(entry.id);
  };

  /// List all PDFs for a given subject.
  public query func listPdfsBySubject(subject : Types.Subject) : async [Types.PdfInfo] {
    PdfLib.listBySubject(pdfs, subject);
  };

  /// Get download URL for a specific PDF.
  public query func getPdfDownloadUrl(id : Types.PdfId) : async ?Text {
    switch (PdfLib.getById(pdfs, id)) {
      case null null;
      case (?entry) ?PdfLib.downloadUrl(entry.storageKey);
    };
  };

  /// Delete a PDF by id.
  /// Returns true if deleted, false if not found.
  public func deletePdf(id : Types.PdfId) : async Bool {
    PdfLib.remove(pdfs, id);
  };
};
