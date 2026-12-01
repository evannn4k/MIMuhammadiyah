import { useModal } from '@/hooks/use-modal';
import { Button } from '@/components/ui/button';
import { FileDown, UserPlus } from 'lucide-react';

interface StaffHeaderSectionProps {
    onCreate: () => void;
}

export default function StaffHeaderSection({
    onCreate,
}: StaffHeaderSectionProps) {
    return (
        <div className="flex flex-col gap-4 rounded-xl bg-card p-6 shadow-sm">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="cursor-pointer transition-colors hover:text-primary">
                    Beranda
                </span>
                <span>/</span>
                <span className="cursor-pointer transition-colors hover:text-primary">
                    Profil Sekolah
                </span>
                <span>/</span>
                <span className="font-semibold text-foreground">
                    Direktori Guru & Staf
                </span>
            </div>
            <div className="flex flex-col gap-4 pt-1 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex max-w-3xl flex-col">
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">
                        Manajemen Direktori Guru & Tenaga Kependidikan
                    </h1>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        Kelola data pimpinan sekolah, tenaga pengajar, dan staf
                        operasional, informasi mata pelajaran, pendidikan
                        terakhir, serta status visibilitas profil di portal
                        publik SMA Negeri 1 Prestasi.
                    </p>
                </div>
                <div className="flex flex-shrink-0 items-center gap-2.5">
                    <Button variant="outline" size="sm" className="h-9 gap-2">
                        <FileDown className="size-4 text-secondary" />
                        <span>Export / Unduh Data</span>
                    </Button>
                    <Button size="sm" className="h-9 gap-2" onClick={onCreate}>
                        <UserPlus className="size-4" />
                        <span>Tambah Pendidik / Staf</span>
                    </Button>
                </div>
            </div>
        </div>
    );
}
