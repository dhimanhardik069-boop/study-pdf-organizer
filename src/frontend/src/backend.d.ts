import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface PdfInfo {
    id: PdfId;
    subject: Subject;
    fileSize: bigint;
    filename: string;
    storageKey: ExternalBlob;
    uploadedAt: bigint;
}
export type PdfId = bigint;
export enum Subject {
    EnglishLiterature = "EnglishLiterature",
    Geography = "Geography",
    Chemistry = "Chemistry",
    History = "History",
    Computer = "Computer",
    Physics = "Physics",
    Civics = "Civics",
    Hindi = "Hindi",
    EnglishLanguage = "EnglishLanguage",
    Biology = "Biology"
}
export interface backendInterface {
    deletePdf(id: PdfId): Promise<boolean>;
    getPdfDownloadUrl(id: PdfId): Promise<string | null>;
    listPdfsBySubject(subject: Subject): Promise<Array<PdfInfo>>;
    uploadPdf(filename: string, subject: Subject, fileSize: bigint, blob: ExternalBlob): Promise<{
        __kind__: "ok";
        ok: PdfId;
    } | {
        __kind__: "err";
        err: string;
    }>;
}
