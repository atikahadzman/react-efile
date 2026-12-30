import type { PaginationResponse } from "./pagination";

export interface Category {
    categoryId: number;
    categoryCode: string;
    categoryName: string;
}

export interface CategoryResponse {
    data: Category[];
    pagination: PaginationResponse;
}

export type CategoryInput = Omit<Category, "categoryId">;