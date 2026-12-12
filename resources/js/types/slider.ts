export interface Slider {
    id: number;
    title: string;
    subtitle?: string | null;
    image_path: string;
    image_url?: string;
    sort_order?: number;
    is_active?: boolean;
    starts_at?: string | null;
    ends_at?: string | null;
    created_at: string;
    updated_at?: string | null;
}

export type SliderTargetDevice = 'all' | 'desktop' | 'mobile';

export interface SliderFilters {
    search?: string;
    status?: 'all' | 'active' | 'inactive' | 'scheduled';
    sort?: string;
    direction?: 'asc' | 'desc';
    page?: string;
    per_page?: string;
}

export interface SliderSummary {
    total_active: number;
    total_inactive: number;
    total_scheduled: number;
    max_slots: number;
}
