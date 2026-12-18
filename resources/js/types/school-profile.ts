export interface SchoolProfileFilter {
    search?: string;
    sort?: string;
    direction?: string;
    page?: string;
    per_page?: string;
}

export interface SchoolProfileGeneral {
    name: string;
    logo_url: string | null;
    address: string | null;
    phone: string | null;
    whatsapp: string | null;
    email: string | null;
    social_links: SocialMedia;
}

export interface SchoolProfile {
    id: number;
    name: string;
    tagline: string | null;
    npsn: string | null;
    nsm: string | null;
    accreditation: string | null;
    accreditation_year: string | null;
    established_year: string | null;
    logo: string | File | null;
    logo_url: string | null;
    history: string | null;
    vision: string | null;
    mission: string[];
    headmaster_name: string | null;
    headmaster_photo: string | null;
    headmaster_photo_link: string | null;
    headmaster_greeting: string | null;
    org_structure_image: string | null;
    org_structure_image_link: string | null;
    address: string;
    village: string | null;
    district: string | null;
    regency: string | null;
    province: string | null;
    postal_code: string | null;
    phone: string | null;
    whatsapp: string | null;
    email: string | null;
    maps_embed_url: string | null;
    maps_url: string | null;
    social_links: SocialMedia;
    created_at: string;
    updated_at?: string;
    [key: string]: any;
}

export interface SocialMedia {
    facebook: string | null;
    instagram: string | null;
    youtube: string | null;
    tiktok: string | null;
}
