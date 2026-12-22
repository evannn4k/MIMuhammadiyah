import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import type { Slider } from '@/types/slider';
import {
    Calendar,
    Clock,
    Eye,
    ArrowLeft,
    Edit,
    Trash2,
    Image as ImageIcon,
    Monitor,
    Smartphone,
    LayoutDashboard,
    TrendingUp,
    RotateCcw,
    CheckCircle,
    XCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
    index as sliderIndex,
    show as sliderShow,
} from '@/routes/dashboard/slider';
import { dashboard } from '@/routes';
import dashboardRoutes from '@/routes/dashboard';
import { formatDate } from '@/lib/utils';
import { can } from '@/lib/middleware';

interface SliderShowProps {
    data: Slider;
}

export default function SliderShow({ data }: SliderShowProps) {
    const canEdit = can('slider.edit');
    const canDelete = can('slider.delete');
    const now = new Date();
    const start = data.starts_at ? new Date(data.starts_at) : null;
    const end = data.ends_at ? new Date(data.ends_at) : null;
    const isScheduled = start && start > now;
    const isExpired = end && end < now;
    const isActive = data.is_active && !isScheduled && !isExpired;

    const getStatusBadge = () => {
        if (isActive) {
            return (
                <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50">
                    <CheckCircle className="size-3" />
                    Aktif
                </Badge>
            );
        } else if (isScheduled) {
            return (
                <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-50">
                    <Clock className="size-3" />
                    Terjadwal
                </Badge>
            );
        } else {
            return (
                <Badge variant="secondary">
                    <XCircle className="size-3" />
                    Non-Aktif
                </Badge>
            );
        }
    };

    const getStatusConfig = () => {
        if (isActive) {
            return {
                label: "Aktif",
                className: "bg-emerald-100 text-emerald-800 border-emerald-200",
                icon: <CheckCircle className="h-3 w-3" />,
                toggleColor: "bg-emerald-500",
            };
        } else if (isScheduled) {
            return {
                label: "Terjadwal",
                className: "bg-blue-100 text-blue-800 border-blue-200",
                icon: <Clock className="h-3 w-3" />,
                toggleColor: "bg-blue-500",
            };
        } else {
            return {
                label: "Non-Aktif",
                className: "bg-gray-100 text-gray-800 border-gray-200",
                icon: <XCircle className="h-3 w-3" />,
                toggleColor: "bg-gray-400",
            };
        }
    };

    const deviceLabels: Record<string, string> = {
        all: 'Semua Perangkat (Desktop & HP)',
        desktop: 'Khusus Desktop PC',
        mobile: 'Khusus Layar Ponsel / Mobile',
    };

    const getDeviceIcon = (device: string) => {
        switch (device) {
            case 'desktop':
                return <Monitor className="h-3 w-3" />;
            case 'mobile':
                return <Smartphone className="h-3 w-3" />;
            default:
                return (
                    <span className="flex items-center gap-1">
                        <Monitor className="h-3 w-3" />
                        <Smartphone className="h-3 w-3" />
                    </span>
                );
        }
    };

    return (
        <>
            <Head title={`${data.title} - Detail Slider`} />
            <div className="flex h-full flex-1 flex-col gap-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <Link
                            href={sliderIndex.url({})}
                            className="mb-2 flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                            <ArrowBack className="h-4 w-4" />
                            Kembali ke Daftar
                        </Link>
                        <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                            {data.title}
                        </h1>
                        {data.subtitle && (
                            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                                {data.subtitle}
                            </p>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" asChild>
                            <Link href={sliderShow({ slider: data.id }).url}>
                                <Eye className="mr-2 h-4 w-4" />
                                Pratinjau
                            </Link>
                        </Button>
                        {canEdit && (
                            <Button
                                variant="outline"
                                onClick={() => console.log('Edit slider')}
                            >
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                            </Button>
                        )}
                    </div>
                </div>

                <Separator />

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="space-y-6 lg:col-span-2">
                        <div className="relative aspect-video overflow-hidden rounded-xl bg-muted shadow-lg">
                            <img
                                src={data.image_path}
                                alt={data.title}
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                            <div className="absolute right-4 bottom-4 left-4 text-white">
                                <h2 className="text-xl font-bold">
                                    {data.title}
                                </h2>
                                {data.subtitle && (
                                    <p className="mt-1 opacity-90">
                                        {data.subtitle}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            {getStatusBadge()}
                            <Badge
                                variant="outline"
                                className="flex items-center gap-1.5"
                            >
                                <ImageIcon className="h-3 w-3" />
                                Slider Banner
                            </Badge>
                            <Badge
                                variant="outline"
                                className="flex items-center gap-1.5"
                            >
                                <CheckCircle className="h-3 w-3" />
                                Posisi #{data.sort_order}
                            </Badge>
                            <Badge variant="muted" className="gap-1.5">
                                <LayoutDashboard className="h-3 w-3" />
                                Aktif: {data.is_active ? "Ya" : "Tidak"}
                            </Badge>
                        </div>

                        <Separator />

                        <div className="border-t pt-4">
                            <h3 className="mb-3 font-medium text-foreground">
                                Jadwal Tayang
                            </h3>
                            <div className="grid gap-3 sm:grid-cols-2">
                                <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <Calendar className="size-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">
                                            Mulai Tayang
                                        </p>
                                        <p className="font-medium">
                                            {data.starts_at
                                                ? formatDate(data.starts_at)
                                                : 'Tanpa batas (Langsung)'}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <Clock className="size-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">
                                            Selesai Tayang
                                        </p>
                                        <p className="font-medium">
                                            {data.ends_at
                                                ? formatDate(data.ends_at)
                                                : 'Tanpa batas (Selamanya)'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Separator />

                        <div className="grid gap-4 sm:grid-cols-3">
                            <Card className="bg-muted/50">
                                <CardContent className="flex items-center justify-between">
                                    <div className="flex flex-col gap-1">
                                        <span className="text-sm text-muted-foreground">
                                            Total CRUD
                                        </span>
                                        <span className="text-2xl font-semibold">
                                            {data.sort_order}
                                        </span>
                                    </div>
                                    <LayoutDashboard className="size-8 text-muted-foreground" />
                                </CardContent>
                            </Card>
                            <Card className="bg-muted/50">
                                <CardContent className="flex items-center justify-between">
                                    <div className="flex flex-col gap-1">
                                        <span className="text-sm text-muted-foreground">
                                            Status
                                        </span>
                                        <span className="text-2xl font-semibold">
                                            {data.is_active
                                                ? "Aktif"
                                                : "Non-Aktif"}
                                        </span>
                                    </div>
                                    <CheckCircle className="size-8 text-primary" />
                                </CardContent>
                            </Card>
                            <Card className="bg-muted/50">
                                <CardContent className="flex items-center justify-between">
                                    <div className="flex flex-col gap-1">
                                        <span className="text-sm text-muted-foreground">
                                            Jadwal
                                        </span>
                                        <span className="text-2xl font-semibold">
                                            {isScheduled
                                                ? "Terjadwal"
                                                : "Aktif"}
                                        </span>
                                    </div>
                                    <Clock className="size-8 text-primary" />
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">
                                    Informasi Slider
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <LayoutDashboard className="size-5" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-foreground">
                                            Slider Banner
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            Manajemen Beranda
                                        </p>
                                    </div>
                                </div>
                                <div className="space-y-1 border-t pt-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">
                                            Dibuat pada
                                        </span>
                                        <span className="font-medium">
                                            {formatDate(data.created_at)}
                                        </span>
                                    </div>
                                    {data.updated_at && (
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">
                                                Diperbarui
                                            </span>
                                            <span className="font-medium">
                                                {formatDate(data.updated_at)}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {canDelete && (
                        <Card className="border-destructive">
                            <CardHeader>
                                <CardTitle className="text-base text-destructive">
                                    Zona Bahaya
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <p className="text-sm text-muted-foreground">
                                    Menghapus slider akan menghapus permanen
                                    data dan tidak dapat dikembalikan.
                                </p>
                                <Button
                                    asChild
                                    variant="destructive"
                                    className="w-full"
                                >
                                    <Link href="#">
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Hapus Slider Ini
                                    </Link>
                                </Button>
                            </CardContent>
                        </Card>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

SliderShow.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Manajemen Slider & Banner Beranda',
            href: dashboardRoutes.slider.index(),
        },
        {
            title: 'Detail Slider',
        },
    ],
};