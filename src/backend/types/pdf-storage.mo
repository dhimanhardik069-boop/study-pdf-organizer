import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type Subject = {
    #Chemistry;
    #Physics;
    #Biology;
    #History;
    #Civics;
    #Geography;
    #Computer;
    #Hindi;
    #EnglishLanguage;
    #EnglishLiterature;
  };

  public type PdfId = Nat;

  public type PdfEntry = {
    id : PdfId;
    filename : Text;
    subject : Subject;
    fileSize : Nat;
    uploadedAt : Int;
    storageKey : Storage.ExternalBlob;
  };

  // Shared-safe record returned to callers (same fields, blob stays ExternalBlob which is Blob = shared)
  public type PdfInfo = {
    id : PdfId;
    filename : Text;
    subject : Subject;
    fileSize : Nat;
    uploadedAt : Int;
    storageKey : Storage.ExternalBlob;
  };
};
