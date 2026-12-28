export interface Category {
    categoryId: number;
    categoryCode: string;
    categoryName: string;
}

export type CategoryResponse = Category[];
export type CategoryInput = Omit<Category, "categoryId">;