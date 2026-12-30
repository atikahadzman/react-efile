import type { PaginationResponse } from "./pagination";

export interface SubCategory {
    subid: number;
    subName: string;
    categoryId: number;
    categoryName: string;
}

export interface SubCategoryResponse {
    data: SubCategory[];
    pagination: PaginationResponse;
}

export type SubCategoryInput = Omit<SubCategory, "subid">;