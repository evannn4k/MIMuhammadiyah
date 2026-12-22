import { Button } from "@/components/ui/button";
import { Printer, Plus } from "lucide-react";
import { can } from "@/lib/middleware";

interface FacilityHeaderSectionProps {
    onCreate: () => void;
}

export default function FacilityHeaderSection({
    onCreate,
}: FacilityHeaderSectionProps) {
    return (
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-3xl space-y-1">
                <h1 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                    Manajemen Sarana & Fasilitas Sekolah
                </h1>
                <p className="text-sm leading-relaxed text-muted-foreground">
                    Inventarisasi dan kelola informasi ruang belajar,
                    laboratorium, sarana olahraga, kapasitas ruang, kondisi
                    fisik, serta status publikasi profil fasilitas pada website
                    resmi.
                </p>
            </div>
            <div className="flex flex-shrink-0 items-center gap-2 self-start md:self-end">
                {can("facility.create") && (
                    <Button size="sm" className="h-9 gap-2" onClick={onCreate}>
                        <Plus className="size-4" />
                        Tambah Fasilitas Baru
                    </Button>
                )}
            </div>
        </div>
    );
}
