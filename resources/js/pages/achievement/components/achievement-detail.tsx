import {
    Trophy,
    Calendar,
    MapPin,
    Globe,
    Award,
    Medal,
    Star,
    ShieldCheck,
    Flag,
    Users,
    User,
    Building2,
    BadgeCheck,
    Link2,
    Clock3,
    Trash2,
} from "lucide-react";
import { router } from "@inertiajs/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DetailData } from "@/components/shared/detail-data";
import DetailFieldWrapper from "@/components/detail-field-wrapper";
import { useModal } from "@/hooks/use-modal";
import { DeleteAlert } from "@/components/delete-alert";
import {
    deleteMethod,
    index as achievementIndex,
} from "@/routes/dashboard/achievement";
import type { Achievement } from "@/types/achievement";
import { formatDate } from "@/lib/utils";

interface AchievementDetailProps {
    achievement: Achievement;
}

function getCategoryIcon(category: string) {
    switch (category) {
        case "Akademik":
            return <Trophy className="size-4" />;
        case "Non-Akademik":
            return <Award className="size-4" />;
        case "Olahraga":
            return <Medal className="size-4" />;
        case "Seni & Budaya":
            return <Star className="size-4" />;
        case "Keagamaan":
            return <ShieldCheck className="size-4" />;
        default:
            return <Trophy className="size-4" />;
    }
}

function getCategoryColor(category: string): string {
    switch (category) {
        case "Akademik":
            return "bg-blue-50 text-blue-700";
        case "Non-Akademik":
            return "bg-gray-100 text-gray-700";
        case "Olahraga":
            return "bg-orange-50 text-orange-700";
        case "Seni & Budaya":
            return "bg-purple-50 text-purple-700";
        case "Keagamaan":
            return "bg-green-50 text-green-700";
        default:
            return "bg-gray-50 text-gray-700";
    }
}

function getLevelIcon(level: string) {
    switch (level) {
        case "Internasional":
            return <Globe className="size-4" />;
        case "Nasional":
            return <Flag className="size-4" />;
        case "Provinsi":
        case "Kabupaten / Kota":
        case "Kecamatan":
            return <MapPin className="size-4" />;
        case "Sekolah":
            return <Award className="size-4" />;
        default:
            return <Award className="size-4" />;
    }
}

function getLevelColor(level: string): string {
    switch (level) {
        case "Internasional":
        case "Nasional":
            return "bg-blue-50 text-blue-700";
        case "Provinsi":
        case "Kabupaten / Kota":
        case "Kecamatan":
        case "Sekolah":
            return "bg-gray-100 text-gray-700";
        default:
            return "bg-gray-50 text-gray-700";
    }
}

function getRecipientIcon(type: string) {
    switch (type) {
        case "student":
            return <User className="size-4" />;
        case "teacher":
            return <Users className="size-4" />;
        case "school":
            return <Building2 className="size-4" />;
        default:
            return <User className="size-4" />;
    }
}

function getRecipientLabel(type: string): string {
    switch (type) {
        case "student":
            return "Siswa";
        case "teacher":
            return "Guru";
        case "school":
            return "Sekolah";
        default:
            return type;
    }
}

export default function AchievementDetail({
    achievement,
}: AchievementDetailProps) {
    const modal = useModal();

    const handleDelete = (item: Record<string, any>) => {
        const id = item?.id ?? achievement.id;
        router.delete(deleteMethod.url(id), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                modal.closeModal();
            },
        });
    };

    const eventDate = formatDate(achievement.event_date);
    const createdAt = formatDate(achievement.created_at);
    const updatedAt = achievement.updated_at
        ? formatDate(achievement.updated_at)
        : null;

    return (
        <>
            <div className="grid gap-6 lg:grid-cols-3">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <Trophy className="size-5 text-primary" />
                            Visual & Informasi Utama
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {achievement.image_url ? (
                            <div className="relative aspect-video overflow-hidden rounded-lg border bg-muted/30">
                                <img
                                    src={achievement.image_url}
                                    alt={achievement.title}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        ) : null}

                        <div className="space-y-4">
                            <div className="flex flex-wrap items-center gap-2">
                                <Badge
                                    variant="outline"
                                    className={getCategoryColor(
                                        achievement.category,
                                    )}
                                >
                                    <span className="flex items-center gap-1">
                                        {getCategoryIcon(achievement.category)}
                                        {achievement.category}
                                    </span>
                                </Badge>
                                <Badge
                                    variant="outline"
                                    className={getLevelColor(achievement.level)}
                                >
                                    <span className="flex items-center gap-1">
                                        {getLevelIcon(achievement.level)}
                                        {achievement.level}
                                    </span>
                                </Badge>
                                {achievement.is_published ? (
                                    <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50">
                                        Tayang Live
                                    </Badge>
                                ) : (
                                    <Badge variant="secondary">
                                        Draft Arsip
                                    </Badge>
                                )}
                            </div>

                            <div className="space-y-2">
                                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                                    {achievement.title}
                                </h2>
                                {achievement.description ? (
                                    <p className="text-sm leading-relaxed text-muted-foreground">
                                        {achievement.description}
                                    </p>
                                ) : null}
                            </div>

                            <div className="flex flex-wrap gap-x-6 gap-y-2 border-t pt-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-2">
                                    <Calendar className="size-4" />
                                    {eventDate}
                                </span>
                                <span className="flex items-center gap-2">
                                    <Trophy className="size-4" />
                                    {achievement.rank}
                                </span>
                                <span className="flex items-center gap-2">
                                    <MapPin className="size-4" />
                                    {achievement.organizer}
                                </span>
                            </div>

                            <div className="pt-2">
                                <DetailFieldWrapper cols={1}>
                                    <DetailData
                                        title="Kategori"
                                        value={
                                            <Badge
                                                variant="outline"
                                                className={getCategoryColor(
                                                    achievement.category,
                                                )}
                                            >
                                                {achievement.category}
                                            </Badge>
                                        }
                                    />
                                    <DetailData
                                        title="Tingkat"
                                        value={
                                            <Badge
                                                variant="outline"
                                                className={getLevelColor(
                                                    achievement.level,
                                                )}
                                            >
                                                {achievement.level}
                                            </Badge>
                                        }
                                    />
                                </DetailFieldWrapper>
                                <DetailFieldWrapper cols={2}>
                                    <DetailData
                                        title="Tahun Capaian"
                                        value={
                                            <span className="text-base font-semibold">
                                                {achievement.year}
                                            </span>
                                        }
                                    />
                                    <DetailData
                                        title="Tanggal Capaian"
                                        value={
                                            <span className="text-base font-semibold">
                                                {eventDate}
                                            </span>
                                        }
                                    />
                                </DetailFieldWrapper>
                                <DetailFieldWrapper cols={1}>
                                    <DetailData
                                        title="Peringkat"
                                        value={
                                            <span className="text-base font-semibold">
                                                {achievement.rank}
                                            </span>
                                        }
                                    />
                                    <DetailData
                                        title="Penyelenggara"
                                        value={
                                            <span className="text-base font-semibold">
                                                {achievement.organizer}
                                            </span>
                                        }
                                    />
                                </DetailFieldWrapper>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="space-y-6 lg:col-span-1">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">
                                Penerima & Publikasi
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <DetailFieldWrapper cols={1}>
                                <DetailData
                                    title="Tipe Penerima"
                                    icon={getRecipientIcon(
                                        achievement.recipient_type,
                                    )}
                                    value={
                                        <span className="text-base font-semibold">
                                            {getRecipientLabel(
                                                achievement.recipient_type,
                                            )}
                                        </span>
                                    }
                                />
                                <DetailData
                                    title="Nama Penerima"
                                    icon={<BadgeCheck className="size-4" />}
                                    value={
                                        <span className="text-base font-semibold">
                                            {achievement.recipient_name}
                                        </span>
                                    }
                                />
                            </DetailFieldWrapper>
                            <DetailFieldWrapper cols={1}>
                                <DetailData
                                    title="URL Publik"
                                    icon={<Link2 className="size-4" />}
                                    value={
                                        <code className="rounded bg-muted px-2 py-1 font-mono text-xs text-foreground">
                                            /prestasi/{achievement.slug}
                                        </code>
                                    }
                                />
                            </DetailFieldWrapper>
                            <DetailFieldWrapper cols={1}>
                                <DetailData
                                    title="Dibuat Pada"
                                    icon={<Clock3 className="size-4" />}
                                    value={
                                        <span className="text-base font-semibold">
                                            {createdAt}
                                        </span>
                                    }
                                />
                                {updatedAt ? (
                                    <DetailData
                                        title="Diperbarui Pada"
                                        icon={<Clock3 className="size-4" />}
                                        value={
                                            <span className="text-base font-semibold">
                                                {updatedAt}
                                            </span>
                                        }
                                    />
                                ) : null}
                            </DetailFieldWrapper>
                        </CardContent>
                    </Card>

                    <Card className="border-destructive/20 bg-destructive/5">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base text-destructive">
                                <Trash2 className="size-5" />
                                Hapus Prestasi
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-xs text-muted-foreground">
                                Tindakan ini akan menghapus data prestasi secara
                                permanen dari sistem. Pastikan Anda benar-benar
                                ingin menghapusnya.
                            </p>
                            <Button
                                type="button"
                                variant="destructive"
                                className="w-full gap-2"
                                onClick={() =>
                                    modal.openDelete({
                                        id: achievement.id,
                                        title: achievement.title,
                                    })
                                }
                            >
                                <Trash2 className="size-4" />
                                Hapus Prestasi Ini
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <DeleteAlert
                modal={modal}
                title="Hapus Prestasi"
                description={`Anda yakin ingin menghapus prestasi "${achievement.title}"? Tindakan ini tidak dapat dibatalkan.`}
                handleDelete={handleDelete}
            />
        </>
    );
}
