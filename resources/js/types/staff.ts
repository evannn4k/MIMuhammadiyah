export interface Staff {
    id: number;
    name: string;
    nip_nuptk: string;
    type: "leadership" | "teacher" | "staff";
    position: string;
    education: string;
    image_path?: string;
    image_url?: string;
    bio: string;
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
