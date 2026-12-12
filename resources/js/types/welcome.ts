export interface StatsItem {
    label: string;
    value: string | number;
    icon?: React.ComponentType<{ className?: string }>;
}

export interface StatsSection {
    title: string;
    subtitle?: string;
    items: StatsItem[];
}

export interface HeroSlide {
    id: number;
    image: string;
    alt: string;
}

export interface HeroSection {
    titleLine1: string;
    titleLine2: string;
    titleLine3: string;
    titleLine4: string;
    description: string;
    ctaLabel: string;
    slides: HeroSlide[];
}

export interface NavLink {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    href?: string;
}

export interface HeaderNav {
    links: NavLink[];
}

export interface VisMisiItem {
    title: string;
    text: string;
}

export interface ProfilSection {
    title: string;
    subtitle: string;
    visi: VisMisiItem;
    misi: VisMisiItem[];
}

export interface AnnouncementCard {
    id: number;
    title: string;
    content: string;
    published_at: string;
    read_more_url: string;
}

export interface AnnouncementSection {
    title: string;
    subtitle?: string;
    cards: AnnouncementCard[];
}

export interface ProgramCardProps {
    id: number;
    title: string;
    image: string;
    description: string;
}

export interface ProgramSection {
    title: string;
    subtitle?: string;
    cards: ProgramCardProps[];
}

export interface GalleryCardProps {
    id: number;
    caption: string;
    image_url: string;
}

export interface FaqItem {
    question: string;
    answer: string;
}

export interface FaqSection {
    title: string;
    subtitle?: string;
    items: FaqItem[];
}

export interface CtaCard {
    title: string;
    description: string;
    buttonLabel: string;
    secondaryLabel: string;
    image: string;
}

export interface CtaSection {
    title: string;
    subtitle?: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
}

export interface EkskulCard {
    id: number;
    title: string;
    image: string;
    description: string;
}

export interface EkskulSection {
    title: string;
    subtitle?: string;
    cards: EkskulCard[];
}

export interface FooterNavLink {
    label: string;
    href: string;
}

export interface FooterSection {
    socials: {
        label: string;
        icon: React.ComponentType<{ className?: string }>;
        href: string;
    }[];
    navLinks: FooterNavLink[];
    contact: { title: string; content: string }[];
}
