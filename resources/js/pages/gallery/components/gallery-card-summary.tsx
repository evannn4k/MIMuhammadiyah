import { Image, FileImage, CheckCircle, HardDrive } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { GallerySummary } from '@/types/gallery';

interface GalleryCardSummaryProps {
    summary: GallerySummary;
}

export default function GalleryCardSummary({
    summary,
}: GalleryCardSummaryProps) {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* KPI 1: Total Lampiran Foto */}
            <Card className="bg-muted/50">
                <CardContent className="flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                            Total Lampiran Foto
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted/50 text-primary">
                            <Image className="size-5" />
                        </span>
                    </div>
                    <div>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl leading-none font-bold text-foreground">
                                {summary.total_attachments.toLocaleString(
                                    'id-ID',
                                )}
                            </span>
                            <span className="text-xs font-medium text-muted-foreground">
                                Berkas
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1.5 border-t border-border/20 pt-1">
                        <Badge className="gap-0.5 rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700">
                            <CheckCircle className="size-3" />+
                            {summary.uploaded_this_month}
                        </Badge>
                        <span className="truncate text-xs font-medium text-muted-foreground">
                            diunggah bulan ini
                        </span>
                    </div>
                </CardContent>
            </Card>

            {/* KPI 2: Foto Terlampir Aktif */}
            <Card className="bg-muted/50">
                <CardContent className="flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                            Foto Terlampir Aktif
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted/50 text-primary">
                            <FileImage className="size-5" />
                        </span>
                    </div>
                    <div>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl leading-none font-bold text-foreground">
                                {summary.active_attachments.toLocaleString(
                                    'id-ID',
                                )}
                            </span>
                            <span className="text-xs font-medium text-muted-foreground">
                                Foto
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1.5 border-t border-border/20 pt-1">
                        <span className="h-2 w-2 flex-shrink-0 rounded-full bg-green-500" />
                        <span className="truncate text-xs font-medium text-muted-foreground">
                            {summary.active_attachments.toLocaleString('id-ID')}{' '}
                            Tampil Publik
                        </span>
                    </div>
                </CardContent>
            </Card>

            {/* KPI 3: Format Terbanyak */}
            <Card className="bg-muted/50">
                <CardContent className="flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                            Format Terbanyak
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted/50 text-primary">
                            <Image className="size-5" />
                        </span>
                    </div>
                    <div>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl leading-none font-bold text-foreground">
                                {summary.top_formats}
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1.5 border-t border-border/20 pt-1">
                        <CheckCircle className="size-3 text-green-500" />
                        <span className="truncate text-xs font-medium text-muted-foreground">
                            Kompresi Otomatis CDN Aktif
                        </span>
                    </div>
                </CardContent>
            </Card>

            {/* KPI 4: Kapasitas Terpakai */}
            <Card className="bg-muted/50">
                <CardContent className="flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                            Kapasitas Terpakai
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted/50 text-primary">
                            <HardDrive className="size-5" />
                        </span>
                    </div>
                    <div className="space-y-1.5">
                        <div className="flex items-baseline justify-between">
                            <span className="text-3xl leading-none font-bold text-foreground">
                                {summary.storage_used}
                            </span>
                            <span className="text-xs font-medium text-muted-foreground">
                                dari {summary.storage_total}
                            </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                            <div
                                className="h-full rounded-full bg-primary transition-all duration-500"
                                style={{
                                    width: `${summary.storage_percentage}%`,
                                }}
                            />
                        </div>
                    </div>
                    <div className="flex items-center justify-between border-t border-border/20 pt-1">
                        <span className="text-xs font-medium text-muted-foreground">
                            {summary.storage_percentage}% Terpakai
                        </span>
                        <span className="text-xs font-semibold text-green-600">
                            Tersedia{' '}
                            {parseFloat(summary.storage_total) -
                                parseFloat(summary.storage_used)}{' '}
                            GB
                        </span>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
