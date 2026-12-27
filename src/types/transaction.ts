export interface Transaction {
    transID: number;
    staffId: number;
    staffName: string;
    categoryId: number;
    cabinetid : number;
    levelid : number;
    fileId: number;
    fileNo: string;
    fileName: string;
    fileDateTaken?: string | null;
    fileDateReturn?: string | null;
    fileTransStatus: string;
    subid: number;
}

export type TransactionResponse = Transaction[];