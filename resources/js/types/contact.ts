export interface ContactOperatingHour {
    day: string;
    hours: string;
}

export interface ContactSocialLinks {
    facebook?: string | null;
    instagram?: string | null;
    youtube?: string | null;
    tiktok?: string | null;
}

export interface ContactInfo {
    address: string;
    phone: string | null;
    whatsapp: string | null;
    email: string | null;
    maps_embed_url: string | null;
    social_links: ContactSocialLinks;
    operating_hours: ContactOperatingHour[];
}

export interface ContactMessageForm {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
}
