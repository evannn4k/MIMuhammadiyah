export interface Staff {
    id: number;
    name: string;
    nip_nuptk: string | null;
    type: "leadership" | "teacher" | "staff";
    position: string;
    education: string | null;
    image_path: string | null;
    image_url?: string | null;
    bio: string | null;
    is_active: boolean;
}

export interface StaffFilters {
    search?: string;
    type?: string;
    status?: string;
    page?: number;
    per_page?: number;
    sort?: string;
    direction?: "asc" | "desc";
}
