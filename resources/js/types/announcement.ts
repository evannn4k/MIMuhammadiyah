import { UserProfile } from "./user";

export interface Announcement {
    id: number;
    author_id: number;
    author?: UserProfile;
    title: string;
    content: string;
    content_excerpt?: string;
    start_date: string;
    end_date: string;
    created_at: string;
    updated_at?: string;
}

export interface AnnouncementFilters {
    search?: string;
    period?: string;
    page?: string;
    per_page?: string;
}
