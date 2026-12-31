import type { PaginationResponse } from "./pagination";

export interface Transaction {
    transID: number;
    staffId: number;
    staffName: string;
    categoryId: number;
    categoryCode: string;
    categoryName: string;
    cabinetid : number;
    cabinetNo : string;
    levelid : number;
    levelNo : string;
    fileId: number;
    fileNo: string;
    fileName: string;
    fileDateTaken?: string | null;
    fileDateReturn?: string | null;
    fileTransStatus: string;
    subid: number;
    subName: string;
}

export interface TransactionResponse {
    data: Transaction[];
    pagination: PaginationResponse;
}

export type TransactionInput = Pick<
    Transaction,
    | "staffId"
    | "fileId"
    | "fileDateTaken"
    | "fileDateReturn"
    | "fileTransStatus"
>;