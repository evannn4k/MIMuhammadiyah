import type { Message } from "@/types/contact-message";
import {
    Mail,
    Phone,
    Printer,
    CheckCircle,
    Calendar,
    Clock,
    User,
    Trash,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useModalType } from "@/types/modal";
import { DeleteAlert } from "@/components/delete-alert";
import { DetailData } from "@/components/shared/detail-data";
import { can } from "@/lib/middleware";
import { Spinner } from "@/components/ui/spinner";

interface ContactMessageDetailProps {
    readProcessing: boolean;
    message: Message;
    onBack: () => void;
    onMarkAsRead?: (id: number) => void;
    onDelete: (id: number) => void;
    modal: useModalType;
}

export default function ContactMessageDetail({
    readProcessing,
    message,
    onBack,
    onMarkAsRead,
    onDelete,
    modal,
}: ContactMessageDetailProps) {
    const canEdit = can("contact-message.edit");

    const handleConfirmDelete = () => {
        onDelete(message.id);
    };

    const formatDate = (dateString: string | null) => {
        if (!dateString) return "-";
        return new Date(dateString).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <Card className="flex h-full flex-col space-y-4 bg-muted/50 p-4">
            <CardContent className="flex flex-1 flex-col space-y-4 p-0">
                <div className="flex flex-col justify-between gap-3 border-b pb-3 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                        <Mail className="size-6 text-primary" />
                        <div>
                            <h2 className="text-base font-semibold text-foreground">
                                Detail Pesan Masuk
                            </h2>
                            <p className="text-xs text-muted-foreground">
                                Diterima langsung dari formulir kontak web
                            </p>
                        </div>
                    </div>
                    <Button variant="outline" size="sm" onClick={onBack}>
                        Kembali
                    </Button>
                </div>

                <div className="grid grid-cols-1 gap-4 rounded-xl border bg-background p-4 md:grid-cols-2">
                    <DetailData
                        title="Nama Pengirim"
                        icon={<User className="size-4 text-primary" />}
                        value={message.name}
                    />
                    <DetailData
                        title="Waktu Diterima"
                        icon={<Calendar className="size-4 text-primary" />}
                        value={formatDate(message.created_at)}
                    />
                    <DetailData
                        title="Email"
                        icon={<Mail className="size-4 text-primary" />}
                        value={
                            message.email ? (
                                <a
                                    href={`mailto:${message.email}`}
                                    className="text-primary hover:underline transition-colors"
                                >
                                    {message.email}
                                </a>
                            ) : (
                                "-"
                            )
                        }
                    />
                    <DetailData
                        title="Telepon"
                        icon={<Phone className="size-4 text-primary" />}
                        value={
                            message.phone ? (
                                <a
                                    href={`tel:${message.phone}`}
                                    className="text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    {message.phone}
                                </a>
                            ) : (
                                "-"
                            )
                        }
                    />
                    <DetailData
                        title="Status"
                        className="md:col-span-2"
                        icon={<CheckCircle className="size-4 text-primary" />}
                        value={
                            <div className="flex items-center gap-2 w-full">
                                {message.status === "new" ? (
                                    <span className="flex items-center gap-1.5 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                                        <span className="relative size-3">
                                            <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-75"></span>
                                            <span className="relative block size-3 rounded-full bg-primary"></span>
                                        </span>
                                        Belum Dibaca
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-1.5 rounded-full bg-secondary/10 px-2 py-0.5 text-xs font-semibold">
                                        <CheckCircle className="size-3.5 " />{" "}
                                        Sudah Dibaca
                                    </span>
                                )}
                                {message.read_at && (
                                    <span className="ml-2 text-xs text-muted-foreground">
                                        (Dibaca: {formatDate(message.read_at)})
                                    </span>
                                )}
                            </div>
                        }
                    />
                </div>

                <DetailData title="Subjek Pesan" value={message.subject} />

                <div className="flex-1 space-y-3 rounded-xl border bg-background p-4">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Isi Pesan
                    </span>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap text-foreground">
                        {message.message}
                    </p>
                </div>

                <div className="flex justify-end gap-2">
                    {can("contact-message.delete") && (
                        <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => modal.openDelete(message)}
                        >
                            <Trash className="mr-2 size-4" />
                            Hapus Pesan
                        </Button>
                    )}
                    {message.status === "new" && canEdit && (
                        <Button
                            size="sm"
                            onClick={() =>
                                onMarkAsRead && onMarkAsRead(message.id)
                            }
                            disabled={readProcessing}
                        >
                            {readProcessing ? (
                                <Spinner />
                            ) : (
                                <CheckCircle className="size-4" />
                            )}
                            Tandai Sudah Dibaca
                        </Button>
                    )}
                </div>
            </CardContent>
            <DeleteAlert
                modal={modal}
                title="Konfirmasi Hapus Pesan"
                description={`Anda yakin ingin menghapus pesan dari ${message.name} dengan subjek "${message.subject}"? Tindakan ini tidak dapat dibatalkan.`}
                handleDelete={handleConfirmDelete}
            />
        </Card>
    );
}
