export interface Transaction {
    staffName: string;
    transID: number;
    staffId: string;
    categoryID: string;
    cabinetid : number;
    levelid : number;
    fileNo: string;
    fileName: string;
    fileDateTaken?: string | null;
    fileDateReturn?: string | null;
    fileTransStatus: string;
    subid: number;
}

export type TransactionResponse = Transaction[];