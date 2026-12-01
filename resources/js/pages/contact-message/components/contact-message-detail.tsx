import { useState } from 'react';
import type { Message } from '@/types/contact-message';
import {
    Mail,
    Phone,
    Printer,
    Trash2,
    Check,
    RefreshCw,
    Send,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface ContactMessageDetailProps {
    message: Message;
    onBack: () => void;
    onMarkAsRead: (id: number) => void;
    onDelete: (id: number) => void;
}

export default function ContactMessageDetail({
    message,
    onBack,
    onMarkAsRead,
    onDelete,
}: ContactMessageDetailProps) {
    const [replyMode, setReplyMode] = useState<'email' | 'wa'>('email');
    const [replyText, setReplyText] = useState('');
    const [sending, setSending] = useState(false);
    const [sentSuccess, setSentSuccess] = useState(false);

    const handleSend = () => {
        setSending(true);
        setTimeout(() => {
            setSending(false);
            setSentSuccess(true);
            setTimeout(() => setSentSuccess(false), 2000);
        }, 900);
    };

    const handleCanned = (type: string) => {
        if (type === 'mutasi') {
            setReplyText(
                'Yth. Bpk/Ibu,\n\nUntuk mutasi masuk semester genap:\n1. Membawa Surat Rekomendasi Sekolah Asal.\n2. Rapor legalisir semester 1-3.\n3. Mengikuti asesmen penempatan.',
            );
        } else if (type === 'ppdb') {
            setReplyText(
                'Halo,\n\nPendaftaran PPDB Tahun Ajaran baru dibuka resmi mulai Mei mendatang secara serentak.',
            );
        } else {
            setReplyText(
                'Terima kasih telah menghubungi kami. Pertanyaan Anda telah diteruskan ke Bagian Terkait.',
            );
        }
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
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="gap-1.5">
                            <Printer className="size-3.5 text-muted-foreground" />
                            <span>Cetak</span>
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            className="gap-1.5 border-destructive/30 text-destructive hover:bg-destructive/10"
                            onClick={() => onDelete(message.id)}
                        >
                            <Trash2 className="size-3.5" />
                            <span>Hapus</span>
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 rounded-xl border bg-background p-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <div>
                            <span className="block text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                Nama Pengirim
                            </span>
                            <span className="text-base font-semibold text-foreground">
                                {message.sender_name}
                            </span>
                        </div>
                        <div className="space-y-1">
                            <span className="block text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                Kontak Pengirim
                            </span>
                            <div className="flex items-center gap-2 text-sm text-foreground">
                                <Mail className="size-4 text-muted-foreground" />
                                <a
                                    href={`mailto:${message.sender_email}`}
                                    className="text-primary hover:underline"
                                >
                                    {message.sender_email}
                                </a>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-foreground">
                                <Phone className="size-4 text-muted-foreground" />
                                <span>+62 812-3456-7890</span>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div>
                            <span className="block text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                Waktu Diterima
                            </span>
                            <span className="text-sm text-foreground">
                                {message.created_at} (Hari ini, 08:30 WIB)
                            </span>
                        </div>
                        <div>
                            <span className="block text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                Subjek Pesan
                            </span>
                            <span className="text-sm font-medium text-foreground">
                                {message.subject}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex-1 space-y-2 rounded-xl border bg-background p-4">
                    <span className="block text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                        Isi Pesan / Pertanyaan
                    </span>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap text-foreground">
                        {message.message_body}
                    </p>
                </div>

                {/* Reply section */}
                <div className="space-y-3 rounded-xl border bg-background p-4">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                            Balas Pesan
                        </span>
                        <div className="flex items-center gap-1 rounded-lg bg-muted p-1">
                            <button
                                type="button"
                                className={`rounded px-3 py-1 text-xs font-semibold transition-colors ${
                                    replyMode === 'email'
                                        ? 'bg-primary text-primary-foreground'
                                        : 'text-muted-foreground hover:text-foreground'
                                }`}
                                onClick={() => setReplyMode('email')}
                            >
                                Email
                            </button>
                            <button
                                type="button"
                                className={`rounded px-3 py-1 text-xs font-semibold transition-colors ${
                                    replyMode === 'wa'
                                        ? 'bg-emerald-600 text-white'
                                        : 'text-muted-foreground hover:text-foreground'
                                }`}
                                onClick={() => setReplyMode('wa')}
                            >
                                WhatsApp
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                        <span className="mr-1 self-center text-xs text-muted-foreground">
                            Canned:
                        </span>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleCanned('mutasi')}
                            className="h-7 text-xs"
                        >
                            Mutasi Siswa
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleCanned('ppdb')}
                            className="h-7 text-xs"
                        >
                            Info PPDB
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleCanned('tu')}
                            className="h-7 text-xs"
                        >
                            Jam Operasional TU
                        </Button>
                    </div>

                    <Textarea
                        placeholder={
                            replyMode === 'email'
                                ? 'Tuliskan respon resmi via Email...'
                                : 'Tuliskan pesan singkat WhatsApp...'
                        }
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        rows={4}
                    />

                    <div className="flex justify-end gap-2">
                        <Button
                            onClick={handleSend}
                            disabled={sending}
                            className={`gap-1.5 ${sentSuccess ? 'bg-emerald-600' : ''}`}
                        >
                            {sending ? (
                                <>
                                    <RefreshCw className="size-4 animate-spin" />
                                    <span>Mengirim...</span>
                                </>
                            ) : sentSuccess ? (
                                <>
                                    <Check className="size-4" />
                                    <span>Terkirim!</span>
                                </>
                            ) : (
                                <>
                                    <Send className="size-4" />
                                    <span>Kirim Respon</span>
                                </>
                            )}
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
