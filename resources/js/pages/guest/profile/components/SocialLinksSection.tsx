import { Facebook, Instagram, Youtube } from "lucide-react";

interface SocialLink {
    label: string;
    url: string;
    icon: "facebook" | "instagram" | "youtube";
}

interface SocialLinksSectionProps {
    social_links: SocialLink[];
}

export default function SocialLinksSection({ social_links }: SocialLinksSectionProps) {
    const iconMap = {
        facebook: Facebook,
        instagram: Instagram,
        youtube: Youtube,
    };

    return (
        <section className="py-20 bg-slate-100/60" data-aos="fade-up" data-aos-delay="700">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-amber-600 font-semibold text-sm tracking-wider uppercase block mb-2">
                        MEDIA SOSIAL
                    </span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-slate-900">
                        Ikuti Kami
                    </h2>
                </div>

                <div className="flex justify-center gap-6 flex-wrap">
                    {social_links.map((social, index) => {
                        const Icon = iconMap[social.icon] ?? Facebook;
                        return (
                            <a
                                key={index}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center hover:shadow-lg hover:bg-slate-50 transition-all duration-300 text-primary hover:text-primary-dark"
                            >
                                <Icon className="w-7 h-7" />
                            </a>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
