import { Plus, Newspaper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";
import { can } from "@/lib/middleware";

interface PostHeaderSectionProps {
    onCreatePost: () => void;
    processing: boolean;
}

export default function PostHeaderSection({
    onCreatePost,
    processing,
}: PostHeaderSectionProps) {
    return (
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex max-w-3xl flex-col gap-1.5">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl text-primary">
                    Manajemen Berita & Informasi
                </h1>
                <p className="text-sm leading-relaxed text-muted-foreground">
                    Kelola artikel, siaran pers, dan pengumuman resmi website
                    sekolah untuk SMA Negeri 1 Prestasi.
                </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
                {can("post.create") && (
                    <Button disabled={processing} onClick={onCreatePost}>
                        {processing ? <Spinner /> : <Plus />}
                        Tulis Berita Baru
                    </Button>
                )}
            </div>
        </div>
    );
}
