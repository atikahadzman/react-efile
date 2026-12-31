import type { PaginationResponse } from "./pagination";

export interface Staff {
    staffId: number;
    staffUsername: string;
    staffName: string;
    staffContactNo: string;
    staffUnit: string;
    staffPassword: string;
}

export interface StaffResponse {
    data: Staff[];
    pagination: PaginationResponse;
}

export type StaffInput = Pick<
    Staff,
    | "staffId"
    | "staffUsername"
    | "staffName"
    | "staffContactNo"
    | "staffUnit"
    | "staffPassword"
>;