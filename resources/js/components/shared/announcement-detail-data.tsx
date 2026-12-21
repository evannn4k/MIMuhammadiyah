import { Badge } from "@/components/ui/badge";
import { Calendar } from "lucide-react";

export function AnnouncementDetailData({
    title,
    content,
    published_at,
}: {
    title: string;
    content: string;
    published_at: string;
}) {
    return (
        <div className="space-y-3">
            <div className="flex items-center gap-2">
                <Calendar className="size-4" />
                <span className="text-sm text-muted-foreground">
                    {published_at}
                </span>
            </div>

            <div>
                <p className="text-sm text-muted-foreground">Pengumuman</p>
                <p className="mt-1 break-keep line-clamp-3 text-foreground">
                    {content}
                </p>
            </div>
        </div>
    );
}