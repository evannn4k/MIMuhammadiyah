export interface Message {
    id: number;
    name: string;
    email: string | null;
    phone: string | null;
    subject: string;
    message: string;
    status: 'new' | 'read';
    read_at: string | null;
    created_at: string;
}

export interface ContactMessageFilters {
    search?: string;
    status?: 'all' | 'new' | 'read';
    page?: number;
    per_page?: number;
    sort?: string;
    direction?: 'asc' | 'desc';
}

export interface ContactMessageSummary {
    total_messages: number;
    new_count: number;
    read_count: number;
}
