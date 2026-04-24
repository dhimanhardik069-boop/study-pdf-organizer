import List "mo:core/List";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import Types "types/pdf-storage";
import PdfMixin "mixins/pdf-storage-api";

actor {
  let pdfs = List.empty<Types.PdfEntry>();

  include MixinObjectStorage();
  include PdfMixin(pdfs);
};
