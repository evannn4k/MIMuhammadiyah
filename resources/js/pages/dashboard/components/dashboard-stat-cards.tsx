import { FileText, Mail, Trophy, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import type { DashboardSummary } from '@/types/dashboard';

interface DashboardStatCardsProps {
    summary: DashboardSummary;
}

export default function DashboardStatCards({
    summary,
}: DashboardStatCardsProps) {
    const items = [
        {
            label: 'Berita Terbit',
            value: summary.posts_published,
            hint: `${summary.posts_draft} draft`,
            icon: FileText,
        },
        {
            label: 'Pesan Baru',
            value: summary.messages_new,
            hint: `dari ${summary.messages_total} pesan`,
            icon: Mail,
        },
        {
            label: 'Prestasi Terbit',
            value: summary.achievements_published,
            hint: `dari ${summary.achievements_total} prestasi`,
            icon: Trophy,
        },
        {
            label: 'Guru & Staff Aktif',
            value: summary.staff_active,
            hint: null,
            icon: Users,
        },
    ];

    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {items.map((item) => (
                <Card key={item.label} className="bg-muted/50">
                    <CardContent className="flex items-center justify-between gap-4">
                        <div className="flex min-w-0 flex-col gap-1">
                            <span className="text-sm text-muted-foreground">
                                {item.label}
                            </span>
                            <span className="text-2xl font-semibold tabular-nums">
                                {item.value}
                            </span>
                            {item.hint && (
                                <span className="text-xs text-muted-foreground">
                                    {item.hint}
                                </span>
                            )}
                        </div>
                        <item.icon
                            className="size-8 shrink-0 text-muted-foreground"
                            aria-hidden="true"
                        />
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
