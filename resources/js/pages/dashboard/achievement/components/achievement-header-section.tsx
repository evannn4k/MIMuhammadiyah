import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { can } from "@/lib/middleware";

interface AchievementHeaderSectionProps {
    onCreateAchievement: () => void;
}

export default function AchievementHeaderSection({
    onCreateAchievement,
}: AchievementHeaderSectionProps) {
    return (
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex max-w-3xl flex-col gap-1.5">
                <h1 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                    Manajemen Prestasi & Penghargaan
                </h1>
                <p className="text-sm leading-relaxed text-muted-foreground">
                    Kelola arsip rekam jejak capaian akademik, kompetisi, dan
                    penghargaan siswa, guru, serta institusi.
                </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
                {can("achievement.create") && (
                    <Button onClick={onCreateAchievement} className="gap-2">
                        <Plus className="size-4" />
                        <span>Tambah Prestasi Baru</span>
                    </Button>
                )}
            </div>
        </div>
    );
}
