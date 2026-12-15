import type { ReactNode } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { ContactInfo } from "@/types/contact";

interface ContactInfoSectionProps {
    contact: ContactInfo;
}

export default function ContactInfoSection({
    contact,
}: ContactInfoSectionProps) {
    const cards: {
        icon: typeof MapPin;
        title: string;
        content: ReactNode;
    }[] = [
        {
            icon: MapPin,
            title: "Alamat",
            content: contact.address,
        },
        {
            icon: Phone,
            title: "Telepon",
            content: (
                <div className="flex flex-col gap-1">
                    {contact.phone && (
                        <a
                            href={`tel:${contact.phone}`}
                            className="transition-colors hover:text-primary"
                        >
                            {contact.phone}
                        </a>
                    )}
                    {contact.whatsapp && (
                        <a
                            href={`https://wa.me/${contact.whatsapp}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-primary"
                        >
                            WhatsApp: {contact.whatsapp}
                        </a>
                    )}
                </div>
            ),
        },
        {
            icon: Mail,
            title: "Email",
            content: contact.email ? (
                <a
                    href={`mailto:${contact.email}`}
                    className="break-all transition-colors hover:text-primary"
                >
                    {contact.email}
                </a>
            ) : (
                "Belum tersedia"
            ),
        },
        {
            icon: Clock,
            title: "Jam Operasional",
            content: (
                <div className="flex flex-col gap-1">
                    {contact.operating_hours.map((hour) => (
                        <p key={hour.day}>
                            <span className="font-medium text-slate-700">
                                {hour.day}
                            </span>{" "}
                            · {hour.hours}
                        </p>
                    ))}
                </div>
            ),
        },
    ];

    return (
        <section className="py-20 bg-white" data-aos="fade-up" data-aos-delay="100">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {cards.map((card) => (
                        <Card key={card.title} className="h-full">
                            <CardContent className="flex h-full flex-col items-center gap-3 text-center">
                                <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                    <card.icon className="size-6" />
                                </div>
                                <h2 className="text-lg font-semibold text-slate-900">
                                    {card.title}
                                </h2>
                                <div className="text-sm leading-relaxed text-slate-600">
                                    {card.content}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
