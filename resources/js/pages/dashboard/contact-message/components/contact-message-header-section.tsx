import { Mail, MessageSquare, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { ContactMessageSummary } from "@/types/contact-message";
import { Badge } from "@/components/ui/badge";

interface ContactMessageHeaderSectionProps {
    summary: ContactMessageSummary;
}

export default function ContactMessageHeaderSection({
    summary,
}: ContactMessageHeaderSectionProps) {
    return (
        <div className="flex flex-col gap-4 rounded-xl">
            <div className="flex flex-col gap-4 pt-1 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-1 gap-3 md:flex-col md:gap-2">
                    <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        Pesan Masuk
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Daftar pertanyaan dan pesan kontak publik yang dikirim
                        melalui situs web sekolah.
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2">
                        <Mail className="text-primary" />
                        <div className="leading-none font-semibold text-sm text-sm-foreground">
                            {summary.total_messages} Total Pesan
                        </div>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2">
                        <MessageSquare className="text-primary" />
                        <div className="leading-none font-semibold text-sm text-primary">
                            {summary.new_count} Pesan Baru
                        </div>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2">
                        <CheckCircle className="text-emerald-600" />
                        <div className="leading-none font-semibold text-sm text-emerald-600">
                            {summary.read_count} Sudah Dibaca
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
