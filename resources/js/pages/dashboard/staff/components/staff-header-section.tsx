import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { can } from "@/lib/middleware";

interface StaffHeaderSectionProps {
    onCreate: () => void;
}

export default function StaffHeaderSection({
    onCreate,
}: StaffHeaderSectionProps) {
    return (
        <div className="flex flex-col gap-4 rounded-xl">
            <div className="flex flex-col gap-4 pt-1 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex max-w-3xl flex-col">
                    <h1 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                        Manajemen Direktori Guru & Tenaga Kependidikan
                    </h1>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        Kelola data pimpinan sekolah, tenaga pengajar, dan staf
                        operasional, informasi mata pelajaran, pendidikan
                        terakhir, serta status visibilitas profil di portal
                        publik SMA Negeri 1 Prestasi.
                    </p>
                </div>
                {can("staff.create") && (
                    <Button size="sm" className="h-9 gap-2" onClick={onCreate}>
                        <Plus />
                        <span>Tambah Staff</span>
                    </Button>
                )}
            </div>
        </div>
    );
}
