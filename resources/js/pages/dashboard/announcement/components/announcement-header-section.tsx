import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { can } from "@/lib/middleware";

interface AnnouncementHeaderSectionProps {
    onCreate: () => void;
}

export default function AnnouncementHeaderSection({
    onCreate,
}: AnnouncementHeaderSectionProps) {
    return (
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex max-w-3xl flex-col gap-1.5">
                <h1 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                    Manajemen Pengumuman
                </h1>
                <p className="text-sm leading-relaxed text-muted-foreground">
                    Kelola pengumuman resmi madrasah untuk wali murid, siswa,
                    dan guru.
                </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
                {can("announcement.create") && (
                    <Button onClick={onCreate} className="gap-2">
                        <Plus className="size-4" />
                        <span>Tambah Pengumuman</span>
                    </Button>
                )}
            </div>
        </div>
    );
}
