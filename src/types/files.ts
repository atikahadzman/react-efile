import type { PaginationResponse } from "./pagination";

export interface Files {
    // fileId: number;
    fileNo: string;
    fileName: string;
    fileDateIn: string;
    categoryId: number;
    categoryCode: string;
    cabinetid: number;
    cabinetNo: string;
    levelid: number;
    levelNo: string;
    levelDesc: string;
    subid: number;
    subName: string;
    fileStatus: string;
    fileStat: string;
}

export interface FilesResponse {
    data: Files[];
    pagination: PaginationResponse;
}

export type FileInput = Pick<
    Files,
    | "fileNo"
    | "fileName"
    | "categoryId"
    | "subid"
    | "cabinetid"
    | "levelid"
    | "fileStatus"
    | "fileStat"
>;