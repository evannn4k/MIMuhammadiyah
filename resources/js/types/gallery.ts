import { UserProfile } from "./user";

export interface Gallery {
    id: number;
    caption: string;
    category: GalleryCategory;
    taken_at: string | null;
    is_published: boolean;
    image_url?: string | null;
    image_path?: File | null;
    uploaded_by: number | null;
    uploader: UserProfile;
}

export interface GalleryFormData {
    caption: string;
    category: GalleryCategory;
    taken_at: string;
    is_published: boolean;
    image_path: File | null;
}

export type GalleryCategory =
    "ekstrakurikuler" | "event" | "akademik" | "keagamaan" | "lainnya" | "";

export interface GalleryFilters {
    search?: string;
    category?: string;
    is_published?: string;
    sort?: string;
    direction?: "asc" | "desc";
    page?: string;
    per_page?: string;
}

export interface GallerySummary {
    total_attachments: number;
    active_attachments: number;
    top_formats: string;
    storage_used: string;
    storage_total: string;
    storage_percentage: number;
    uploaded_this_month: number;
}
