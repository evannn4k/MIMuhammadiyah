import { Link } from "@inertiajs/react";
import { FileText, Images, Mail, Megaphone } from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { index as postIndex } from "@/routes/dashboard/post";
import { index as contactMessageIndex } from "@/routes/dashboard/contact-message";
import { index as sliderIndex } from "@/routes/dashboard/slider";
import { index as announcementIndex } from "@/routes/dashboard/announcement";
import type { DashboardAttention } from "@/types/dashboard";

interface DashboardAttentionListProps {
    attention: DashboardAttention;
}

export default function DashboardAttentionList({
    attention,
}: DashboardAttentionListProps) {
    const items = [
        {
            label: "Berita masih draft",
            value: attention.posts_draft,
            href: postIndex.url({ query: { status: "draft" } }),
            icon: FileText,
        },
        {
            label: "Pesan belum dibaca",
            value: attention.messages_new,
            href: contactMessageIndex.url({ query: { status: "new" } }),
            icon: Mail,
        },
        {
            label: "Slider berakhir dalam 7 hari",
            value: attention.sliders_expiring,
            href: sliderIndex.url(),
            icon: Images,
        },
        {
            label: "Pengumuman berakhir dalam 7 hari",
            value: attention.announcements_ending,
            href: announcementIndex.url(),
            icon: Megaphone,
        },
    ];

    return (
        <Card className="min-w-0 bg-muted/50">
            <CardHeader>
                <CardTitle className="text-red-500">
                    <span className="relative inline-block size-3 mr-2 align-middle">
                        <span className="absolute inset-0 animate-ping rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative block size-3 rounded-full bg-red-500"></span>
                    </span>
                    <span className="align-middle">Perlu Perhatian</span>
                </CardTitle>
                <CardDescription>
                    Item yang menunggu tindakan atau segera berakhir
                </CardDescription>
            </CardHeader>
            <CardContent className="min-w-0">
                <ul className="flex flex-col divide-y">
                    {items.map((item) => (
                        <li key={item.label}>
                            <Link
                                href={item.href}
                                className="-mx-2 flex items-center justify-between gap-3 rounded-md px-2 py-3 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <span className="flex min-w-0 items-center gap-2 text-sm">
                                    <item.icon
                                        className="size-4 shrink-0 text-muted-foreground"
                                        aria-hidden="true"
                                    />
                                    <span className="truncate">
                                        {item.label}
                                    </span>
                                </span>
                                <Badge
                                    variant={
                                        item.value > 0 ? "warning" : "muted"
                                    }
                                >
                                    {item.value}
                                </Badge>
                            </Link>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
}
