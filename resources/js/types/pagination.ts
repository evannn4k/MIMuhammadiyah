export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface LaravelPagination<T> {
    data: T[];
    links: LinkPagination;
    meta: MetaPagination;
}

export interface LinkPagination {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
}

export interface MetaPagination {
    current_page: number;
    from: number | null;
    last_page: number;
    links: PaginationLink[];
    path: string;
    per_page: number;
    to: number | null;
    total: number;
}

export interface LaravelPaginationDefault<T> {
    current_page: number;
    data: T[];
    first_page_url: string;
    from: number | null;
    last_page: number;
    last_page_url: string;
    links: PaginationLink[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number | null;
    total: number;
}

export interface SimplePagination {
    current_page: number
    last_page: number
    next_page_url: string | null
}