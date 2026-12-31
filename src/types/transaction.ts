import type { PaginationResponse } from "./pagination";

export interface Transaction {
    transID: number;
    staffId: number;
    staffName: string;
    fileId: number;
    fileNo: string;
    fileName: string;
    fileDateTaken?: string | null;
    fileDateReturn?: string | null;
    fileTransStatus: string;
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