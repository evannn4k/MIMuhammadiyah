import { Link } from "@inertiajs/react";
import {
    Card,
    CardAction,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { index as contactMessageIndex } from "@/routes/dashboard/contact-message";
import { formatDateTime } from "@/lib/utils";
import type { DashboardLatestMessage } from "@/types/dashboard";

interface DashboardLatestMessagesProps {
    messages: DashboardLatestMessage[];
}

export default function DashboardLatestMessages({
    messages,
}: DashboardLatestMessagesProps) {
    return (
        <Card className="min-w-0 bg-muted/50">
            <CardHeader className="">
                <CardTitle>Pesan Terbaru</CardTitle>
            </CardHeader>
            <CardContent className="min-w-0 flex flex-col gap-2">
                {messages.length === 0 ? (
                    <p className="py-6 text-center text-sm text-muted-foreground">
                        Belum ada pesan masuk.
                    </p>
                ) : (
                    <ul className="flex flex-col divide-y">
                        {messages.map((message) => (
                            <li key={message.id}>
                                <Link
                                    href={
                                        contactMessageIndex.url() +
                                        "?search=" +
                                        message.name
                                    }
                                    className="-mx-2 flex flex-col gap-1 rounded-md px-2 py-3 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <span className="line-clamp-1 text-sm font-medium">
                                            {message.subject}
                                        </span>
                                        <Badge
                                            variant={
                                                message.status === "new"
                                                    ? "info"
                                                    : "muted"
                                            }
                                        >
                                            {message.status === "new"
                                                ? "Baru"
                                                : "Dibaca"}
                                        </Badge>
                                    </div>
                                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs text-muted-foreground">
                                        <span className="truncate">
                                            {message.name}
                                        </span>
                                        {message.created_at && (
                                            <span>
                                                {formatDateTime(
                                                    message.created_at,
                                                )}
                                            </span>
                                        )}
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
                <Button asChild variant="link" size="sm" className="mx-auto">
                    <Link href={contactMessageIndex.url()}>Lihat semua</Link>
                </Button>
            </CardContent>
        </Card>
    );
}
