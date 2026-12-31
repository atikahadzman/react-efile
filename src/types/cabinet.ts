import type { PaginationResponse } from "./pagination";

export interface Cabinet {
    cabinetid: number;
    cabinetNo: string;
    cabinetDesc: string;
    subid: number;
    subName: string;
    categoryId: number;
    categoryCode: string;
    categoryName: string;
}

export interface CabinetResponse {
    data: Cabinet[];
    pagination: PaginationResponse;
}

export type CabinetInput = Pick<
    Cabinet,
    | "cabinetNo"
    | "cabinetDesc"
    | "subid"
    | "categoryId"
>;