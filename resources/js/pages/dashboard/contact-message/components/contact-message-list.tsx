import type { Message } from "@/types/contact-message";
import { Mail } from "lucide-react";
import type { LinkPagination, MetaPagination } from "@/types/pagination";
import { ContactMessagePagination } from "./contact-message-pagination";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface ContactMessageListProps {
    messages: Message[];
    selectedId: number | null;
    onSelect: (id: number) => void;
    links: LinkPagination;
    meta: MetaPagination;
}

export default function ContactMessageList({
    messages,
    selectedId,
    onSelect,
    links,
    meta,
}: ContactMessageListProps) {
    return (
        <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto p-4">
                {messages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center py-12">
                        <Mail className="size-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-semibold text-foreground mb-1">
                            Belum ada pesan
                        </h3>
                        <p className="text-sm text-muted-foreground">
                            Belum ada pesan kontak yang masuk.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {messages.map((msg) => {
                            const isSelected = selectedId === msg.id;
                            const isNew = msg.status === "new";

                            return (
                                <button
                                    key={msg.id}
                                    type="button"
                                    onClick={() => onSelect(msg.id)}
                                    className={`w-full flex flex-col gap-3 rounded-lg border px-4 py-3 text-left transition-all ${
                                        isSelected
                                            ? "border-primary bg-primary/10"
                                            : "border-border bg-card hover:bg-muted/50"
                                    }`}
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="flex min-w-0 items-center gap-2">
                                            {isNew && (
                                                <span className="relative size-3">
                                                    <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-75"></span>
                                                    <span className="relative block size-3 rounded-full bg-primary"></span>
                                                </span>
                                            )}
                                            <span className="truncate text-sm font-semibold text-foreground">
                                                {msg.name}
                                            </span>
                                        </div>
                                        <Badge variant="outline" className="text-xs flex-shrink-0">
                                            {msg.subject}
                                        </Badge>
                                    </div>
                                    <p className="line-clamp-2 text-xs text-muted-foreground">
                                        {msg.message}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {formatDate(msg.created_at)}
                                    </p>
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>
            {meta.total > 0 && meta.total > meta.per_page && (
                <ContactMessagePagination links={links} meta={meta} />
            )}
        </div>
    );
}
