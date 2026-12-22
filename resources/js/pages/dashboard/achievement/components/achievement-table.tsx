import { Link, router } from "@inertiajs/react";
import { useState } from "react";
import {
    MoreHorizontal,
    Trophy,
    Award,
    Flag,
    MapPin,
    Globe,
    Calendar,
    Medal,
    Star,
    ShieldCheck,
    Eye,
    SquarePen,
    Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import type { LaravelPagination } from "@/types/pagination";
import type { Achievement } from "@/types/achievement";
import { PaginationPage } from "@/components/pagination-page";
import { show as achievementShow } from "@/routes/dashboard/achievement";
import { can } from "@/lib/middleware";

interface AchievementTableProps {
    data: LaravelPagination<Achievement>;
    query: Record<string, any>;
    updateQuery: (params: Record<string, any>) => void;
    onEdit: (achievement: Achievement) => void;
    onDelete: (achievement: Achievement) => void;
}

function getCategoryIcon(category: string) {
    switch (category) {
        case "Akademik":
            return <Trophy className="size-3" />;
        case "Non-Akademik":
            return <Award className="size-3" />;
        case "Olahraga":
            return <Medal className="size-3" />;
        case "Seni & Budaya":
            return <Star className="size-3" />;
        case "Keagamaan":
            return <ShieldCheck className="size-3" />;
        default:
            return <Trophy className="size-3" />;
    }
}

function getCategoryVariant(
    category: string,
): "info" | "muted" | "warning" | "success" | "default" {
    switch (category) {
        case "Akademik":
            return "info";
        case "Non-Akademik":
            return "muted";
        case "Olahraga":
            return "warning";
        case "Seni & Budaya":
            return "default";
        case "Keagamaan":
            return "success";
        default:
            return "muted";
    }
}

function getLevelIcon(level: string) {
    switch (level) {
        case "Internasional":
            return <Globe className="size-3" />;
        case "Nasional":
            return <Flag className="size-3" />;
        case "Provinsi":
            return <MapPin className="size-3" />;
        case "Kabupaten / Kota":
            return <MapPin className="size-3" />;
        case "Kecamatan":
            return <MapPin className="size-3" />;
        case "Sekolah":
            return <Award className="size-3" />;
        default:
            return <Award className="size-3" />;
    }
}

function getLevelVariant(level: string): "info" | "muted" {
    switch (level) {
        case "Internasional":
        case "Nasional":
            return "info";
        case "Provinsi":
        case "Kabupaten / Kota":
        case "Kecamatan":
        case "Sekolah":
        default:
            return "muted";
    }
}

export default function AchievementTable({
    data,
    query,
    updateQuery,
    onEdit,
    onDelete,
}: AchievementTableProps) {
    const [processingId, setProcessingId] = useState<number | null>(null);
    const canEdit = can("achievement.edit");
    const canDelete = can("achievement.delete");
    const canPublish = can("achievement.publication");

    const handleTogglePublish = (
        achievement: Achievement,
        checked: boolean,
    ) => {
        setProcessingId(achievement.id);
        router.patch(
            `/dashboard/prestasi/${achievement.id}`,
            { is_published: checked },
            {
                preserveScroll: true,
                onFinish: () => setProcessingId(null),
            },
        );
    };

    const existsData: boolean = Boolean(data.data && data.data.length > 0);

    return (
        <div className="overflow-hidden rounded-xl shadow-sm">
            <div className="w-full overflow-x-auto">
                <Table>
                    <TableHeader className="bg-muted/50">
                        <TableRow>
                            <TableHead>Foto & Prestasi</TableHead>
                            <TableHead>Kategori & Tingkat</TableHead>
                            <TableHead>Penerima & Peran</TableHead>
                            <TableHead>Peringkat & Waktu</TableHead>
                            <TableHead>Publikasi</TableHead>
                            <TableHead className="text-right">Aksi</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody className="divide-surface-container divide-y">
                        {existsData ? (
                            data.data.map((achievement: Achievement) => (
                                <TableRow
                                    key={achievement.id}
                                    className="hover:bg-surface-container-low/60 group transition-colors"
                                >
                                    <TableCell className="px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            {achievement.image_url ? (
                                                <div className="bg-surface-container relative aspect-[4/3] h-12 flex-shrink-0 overflow-hidden rounded-lg border shadow-sm">
                                                    <img
                                                        src={
                                                            achievement.image_url
                                                        }
                                                        alt={achievement.title}
                                                        className="h-full w-full object-cover"
                                                    />
                                                </div>
                                            ) : (
                                                <div className="bg-surface-container flex aspect-[4/3] h-12 flex-shrink-0 items-center justify-center rounded-lg">
                                                    {getCategoryIcon(
                                                        achievement.category,
                                                    )}
                                                </div>
                                            )}
                                            <div className="flex min-w-0 flex-col">
                                                <span className="font-headline-sm text-headline-sm truncate font-semibold text-foreground transition-colors group-hover:text-primary">
                                                    {achievement.title}
                                                </span>
                                                <span className="font-label-sm text-label-sm mt-0.5 flex items-center gap-1 text-muted-foreground">
                                                    <MapPin className="size-3 text-muted-foreground" />
                                                    {achievement.organizer}
                                                </span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="px-4 py-3">
                                        <div className="flex flex-col items-start gap-1.5">
                                            <Badge
                                                variant={getCategoryVariant(
                                                    achievement.category,
                                                )}
                                            >
                                                <span className="flex items-center gap-1">
                                                    {getCategoryIcon(
                                                        achievement.category,
                                                    )}
                                                    {achievement.category}
                                                </span>
                                            </Badge>
                                            <Badge
                                                variant={getLevelVariant(
                                                    achievement.level,
                                                )}
                                            >
                                                <span className="flex items-center gap-1">
                                                    {getLevelIcon(
                                                        achievement.level,
                                                    )}
                                                    {achievement.level}
                                                </span>
                                            </Badge>
                                        </div>
                                    </TableCell>
                                    <TableCell className="px-4 py-3">
                                        <div className="flex min-w-0 flex-col">
                                            <span className="font-headline-sm text-headline-sm truncate font-medium text-foreground">
                                                {achievement.recipient_name}
                                            </span>
                                            <span className="font-label-sm text-label-sm inline-flex items-center gap-1 text-muted-foreground">
                                                {achievement.recipient_type}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="px-4 py-3">
                                        <div className="flex flex-col">
                                            <span className="font-headline-sm text-headline-sm flex items-center gap-1 font-semibold text-foreground">
                                                {achievement.rank}
                                            </span>
                                            <span className="font-body-sm text-body-sm mt-0.5 text-muted-foreground">
                                                {new Date(
                                                    achievement.event_date,
                                                ).toLocaleDateString("id-ID", {
                                                    day: "numeric",
                                                    month: "long",
                                                    year: "numeric",
                                                })}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="px-4 py-3 text-center">
                                        <div
                                            className="flex flex-col items-center gap-1"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <div className="flex items-center gap-2">
                                                {canPublish && (
                                                    <Switch
                                                        id={`achievement-publish-${achievement.id}`}
                                                        checked={
                                                            achievement.is_published
                                                        }
                                                        disabled={
                                                            processingId ===
                                                            achievement.id
                                                        }
                                                        onCheckedChange={(
                                                            checked,
                                                        ) =>
                                                            handleTogglePublish(
                                                                achievement,
                                                                checked,
                                                            )
                                                        }
                                                    />
                                                )}
                                                <Label
                                                    htmlFor={`achievement-publish-${achievement.id}`}
                                                    className="text-xs text-muted-foreground cursor-pointer"
                                                >
                                                    {achievement.is_published
                                                        ? "Tayang Live"
                                                        : "Draft Arsip"}
                                                </Label>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="px-4 py-3 text-right">
                                        <div className="inline-flex items-center gap-1">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                asChild
                                            >
                                                <Link
                                                    href={
                                                        achievementShow(
                                                            achievement.id,
                                                        ).url
                                                    }
                                                >
                                                    <Eye className="size-4" />
                                                </Link>
                                            </Button>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                    >
                                                        <MoreHorizontal className="size-4" />
                                                        <span className="sr-only">
                                                            Aksi
                                                        </span>
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>
                                                        Aksi
                                                    </DropdownMenuLabel>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem asChild>
                                                        <Link
                                                            href={
                                                                achievementShow(
                                                                    achievement.id,
                                                                ).url
                                                            }
                                                        >
                                                            <Eye className="mr-2 size-4" />
                                                            Detail
                                                        </Link>
                                                    </DropdownMenuItem>
                                                    {canEdit && (
                                                        <DropdownMenuItem
                                                            onClick={() =>
                                                                onEdit(achievement)
                                                            }
                                                        >
                                                            <SquarePen className="mr-2 size-4" />
                                                            Edit
                                                        </DropdownMenuItem>
                                                    )}
                                                    {canDelete && (
                                                        <DropdownMenuItem
                                                            variant="destructive"
                                                            onClick={() =>
                                                                onDelete(
                                                                    achievement,
                                                                )
                                                            }
                                                        >
                                                            <Trash2 className="mr-2 size-4" />
                                                            Hapus
                                                        </DropdownMenuItem>
                                                    )}
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={7}
                                    className="h-24 text-center"
                                >
                                    Tidak ada data.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            {existsData && (
                <PaginationPage
                    updateQuery={updateQuery}
                    links={data.links}
                    meta={data.meta}
                />
            )}
        </div>
    );
}
