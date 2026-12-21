import type { PostStatus } from './post';

export interface DashboardSummary {
    posts_published: number;
    posts_draft: number;
    posts_archived: number;
    messages_new: number;
    messages_total: number;
    achievements_published: number;
    achievements_total: number;
    staff_active: number;
}

export interface DashboardPostMonthly {
    month: string;
    label: string;
    total: number;
}

export interface DashboardAchievementLevel {
    level: string;
    total: number;
}

export interface DashboardPostStatus {
    status: PostStatus;
    total: number;
}

export interface DashboardLatestMessage {
    id: number;
    name: string;
    subject: string;
    status: 'new' | 'read';
    created_at: string | null;
}

export interface DashboardPopularPost {
    id: number;
    slug: string;
    title: string;
    views_count: number;
    published_at: string | null;
}

export interface DashboardAttention {
    posts_draft: number;
    messages_new: number;
    sliders_expiring: number;
    announcements_ending: number;
}

export interface DashboardProps {
    summary: DashboardSummary;
    posts_monthly: DashboardPostMonthly[];
    achievements_by_level: DashboardAchievementLevel[];
    post_status: DashboardPostStatus[];
    latest_messages: DashboardLatestMessage[];
    popular_posts: DashboardPopularPost[];
    attention: DashboardAttention;
}
