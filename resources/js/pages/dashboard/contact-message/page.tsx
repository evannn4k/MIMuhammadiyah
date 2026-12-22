import { Head, router } from "@inertiajs/react";
import { useQueryParams } from "@/hooks/use-query-params";
import { dashboard } from "@/routes";
import { index, read, deleteMethod } from "@/routes/dashboard/contact-message";
import { useModal } from "@/hooks/use-modal";
import type { ContactMessageSummary, Message } from "@/types/contact-message";
import type { LaravelPagination } from "@/types/pagination";
import ContactMessageHeaderSection from "./components/contact-message-header-section";
import ContactMessageToolbar from "./components/contact-message-toolbar";
import ContactMessageList from "./components/contact-message-list";
import ContactMessageDetail from "./components/contact-message-detail";
import { MessageSquare } from "lucide-react";
import { useState } from "react";

interface ContactMessagePageProps {
    data: LaravelPagination<Message>;
    summary: ContactMessageSummary;
    filters: Record<string, any>;
}

export default function ContactMessagePage({
    data,
    summary,
    filters,
}: ContactMessagePageProps) {
    const { data: messages, meta, links } = data;
    const { query, updateQuery } = useQueryParams(index.url(), filters);
    const modal = useModal();
    const [readProcessing, setReadProcessing] = useState<boolean>(false);

    const [selectedMessageId, setSelectedMessageId] = useState<number | null>(
        null,
    );

    const handleSelectMessage = (id: number) => {
        setSelectedMessageId(id);
    };

    const handleMarkAsRead = (id: number) => {
        router.patch(
            read.url(id),
            {},
            {
                preserveScroll: true,
                preserveState: true,
                onBefore: () => {
                    setReadProcessing(true);
                },
                onFinish: () => {
                    setReadProcessing(false);
                },
            },
        );
    };

    const handleDelete = (id: number) => {
        router.delete(deleteMethod.url(id), {
            onSuccess: () => {
                setSelectedMessageId(null);
            },
        });
    };

    const selectedMessage = messages.find((m) => m.id === selectedMessageId);

    return (
        <>
            <Head title="Pesan Masuk" />
            <div className="flex h-full flex-1 flex-col gap-4 md:gap-6 overflow-x-auto rounded-xl p-4 md:p-6">
                <ContactMessageHeaderSection summary={summary} />
                <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-12 items-start">
                    <div className="lg:col-span-4">
                        <div className="flex h-full flex-col rounded-xl border bg-card">
                            <ContactMessageToolbar
                                query={query}
                                updateQuery={updateQuery}
                            />
                            <ContactMessageList
                                messages={messages}
                                selectedId={selectedMessageId}
                                onSelect={handleSelectMessage}
                                links={links}
                                meta={meta}
                            />
                        </div>
                    </div>
                    <div className="lg:col-span-8">
                        {selectedMessage ? (
                            <ContactMessageDetail
                                readProcessing={readProcessing}
                                message={selectedMessage}
                                onBack={() => setSelectedMessageId(null)}
                                onMarkAsRead={handleMarkAsRead}
                                onDelete={handleDelete}
                                modal={modal}
                            />
                        ) : (
                            <div className="flex h-full items-center justify-center rounded-xl border bg-card p-8">
                                <div className="text-center">
                                    <MessageSquare className="mx-auto mb-4 size-12 text-muted-foreground" />
                                    <p className="text-muted-foreground">
                                        Pilih pesan untuk melihat detail
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

ContactMessagePage.layout = {
    breadcrumbs: [
        {
            title: "Dashboard",
            href: dashboard(),
        },
        {
            title: "Pesan Masuk",
            href: index.url(),
        },
    ],
};
