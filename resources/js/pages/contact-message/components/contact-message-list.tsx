import type { Message } from '@/types/contact-message';
import { Star } from 'lucide-react';

interface ContactMessageListProps {
    messages: Message[];
    selectedId: number | null;
    onSelect: (id: number) => void;
}

export default function ContactMessageList({
    messages,
    selectedId,
    onSelect,
}: ContactMessageListProps) {
    // Dummy messages if none provided
    const displayMessages =
        messages && messages.length > 0
            ? messages
            : [
                  {
                      id: 1,
                      sender_name: 'Bpk. Hendra Gunawan',
                      sender_email: 'hendra.g@gmail.com',
                      subject: 'Informasi Mutasi Siswa Masuk Semester Genap',
                      message_body:
                          'Selamat pagi admin TU SMA 1 Prestasi, mohon panduan dan prosedur resmi terkait kepindahan putra kami...',
                      created_at: '10 mnt lalu',
                      is_read: false,
                      is_new: true,
                  },
                  {
                      id: 2,
                      sender_name: 'Nabila Az-Zahra',
                      sender_email: 'nabila.zz@gmail.com',
                      subject: 'Klarifikasi Sertifikat Juara Olimpiade',
                      message_body:
                          'Halo panitia, mohon maaf untuk data nama di sertifikat lomba sains kemarin terdapat kesalahan penulisan...',
                      created_at: '45 mnt lalu',
                      is_read: false,
                      is_new: false,
                  },
                  {
                      id: 3,
                      sender_name: 'Ibu Siti Aminah',
                      sender_email: 'siti.aminah@yahoo.co.id',
                      subject: 'Jadwal Pengambilan Ijazah Alumni 2024',
                      message_body:
                          'Assalamu’alaikum, ingin menanyakan apakah ijazah kelulusan tahun ajaran 2023/2024 sudah dapat diambil di ruang tata usaha?',
                      created_at: '2 jam lalu',
                      is_read: true,
                      is_new: false,
                  },
              ];

    return (
        <div className="space-y-2">
            {displayMessages.map((msg) => {
                const isSelected = selectedId === msg.id;
                return (
                    <div
                        key={msg.id}
                        onClick={() => onSelect(msg.id)}
                        className={`cursor-pointer rounded-lg border p-3 transition-all ${
                            isSelected
                                ? 'border-primary bg-muted shadow-sm'
                                : 'border-border bg-card hover:bg-muted/50'
                        }`}
                    >
                        <div className="flex items-start justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-2">
                                {!msg.is_read && (
                                    <span className="h-2 w-2 flex-shrink-0 animate-pulse rounded-full bg-primary" />
                                )}
                                <span className="truncate text-sm font-semibold text-foreground">
                                    {msg.sender_name}
                                </span>
                            </div>
                            <span className="flex-shrink-0 text-xs text-muted-foreground">
                                {msg.created_at}
                            </span>
                        </div>
                        <p className="mt-1 truncate text-xs font-semibold text-foreground">
                            {msg.subject}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                            {msg.message_body}
                        </p>
                    </div>
                );
            })}
        </div>
    );
}
