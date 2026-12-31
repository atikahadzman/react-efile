import type { PaginationResponse } from "./pagination";

export interface Level {
    levelid: number;
    levelNo: string;
    levelDesc: string;
    cabinetid: number;
    cabinetNo: string;
    subid: number;
    subName: string;
    categoryId: number;
    categoryCode: string;
    categoryName: string;
}

export interface LevelResponse {
    data: Level[];
    pagination: PaginationResponse;
}

export type LevelInput = Pick<
    Level,
    | "levelNo"
    | "levelDesc"
    | "cabinetid"
    | "subid"
    | "categoryId"
>;