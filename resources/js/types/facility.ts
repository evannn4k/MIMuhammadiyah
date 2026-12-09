export interface Facility {
    id: number;
    name: string;
    description: string | null;
    image_path: string | null;
    image_url?: string | null;
    capacity: string | null;
    condition: "baik" | "cukup" | "perlu_perbaikan" | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface FacilityFilters {
    search?: string;
    condition?: string;
    capacity?: string;
    page?: number;
    per_page?: number;
    sort?: string;
    direction?: "asc" | "desc";
}
