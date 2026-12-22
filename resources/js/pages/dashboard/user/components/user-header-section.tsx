import { Plus, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { can } from "@/lib/middleware";

interface UserHeaderSectionProps {
    onCreateUser: () => void;
}

export default function UserHeaderSection({
    onCreateUser,
}: UserHeaderSectionProps) {
    return (
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex max-w-3xl flex-col gap-1.5">
                <h1 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                    Manajemen Pengguna & Staf
                </h1>
                <p className="text-sm leading-relaxed text-muted-foreground">
                    Kelola data akun staf, guru, dan administrator website
                    sekolah untuk MI Muhammadiyah.
                </p>
            </div>
            {can("user.create") && (
                <div className="flex shrink-0 items-center gap-3">
                    <Button onClick={onCreateUser}>
                        <Plus />
                        Tambah Pengguna Baru
                    </Button>
                </div>
            )}
        </div>
    );
}
