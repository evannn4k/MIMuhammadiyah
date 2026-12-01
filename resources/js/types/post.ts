import { UserProfile } from "./user";

export type PostCategory =
    | "akademik"
    | "kesiswaan"
    | "kegiatan"
    | "pengumuman"
    | "prestasi"
    | "keagamaan"
    | "umum";

export type PostStatus = "draft" | "published" | "archived";

export interface Post {
    id?: number;
    author_id?: number;
    author?: UserProfile;
    category?: PostCategory | null;
    title: string;
    slug?: string;
    excerpt?: string | null;
    content?: string | null;
    image_path?: string | null;
    image_url?: string | null;
    status: PostStatus;
    published_at?: string | null;
    is_pinned?: boolean;
    views_count?: number;
    created_at: string;
    updated_at: string;
}

export interface PostFilters {
    search?: string;
    category?: string;
    status?: PostStatus;
    page?: string;
    per_page?: string;
}

export interface PostSummary {
    total_publications: number;
    total_readers: number;
    draft_count: number;
    pending_review: number;
    comments_pending_moderation: number;
}

export interface Tag {
    id: number;
    name: string;
}
