import { Head } from "@inertiajs/react";
import { useQueryParams } from "@/hooks/use-query-params";
import { gallery } from "@/routes";
import type { LaravelPagination } from "@/types/pagination";
import type { Gallery, GalleryFilters } from "@/types/gallery";
import { GuestPageHeader } from "@/components/shared/guest-page-header";
import GalleryToolbar from "./components/GalleryToolbar";
import GalleryGrid from "./components/GalleryGrid";

interface GalleryPageProps {
    data: LaravelPagination<Gallery>;
    filters: GalleryFilters;
}

export default function GalleryPage({ data, filters }: GalleryPageProps) {
    const { query, updateQuery } = useQueryParams(gallery.url(), filters);

    return (
        <>
            <Head title="Galeri" />
            <main className="bg-slate-50 min-h-screen">
                <GuestPageHeader
                    title="Galeri"
                    description="Kumpulan dokumentasi aktivitas sekolah yang menampilkan kebersamaan, semangat belajar, kreativitas dan nilai-nilai Islami."
                />
                <section className="py-16">
                    <div className="container mx-auto px-6">
                        <GalleryToolbar query={query} updateQuery={updateQuery} />
                        <GalleryGrid data={data} updateQuery={updateQuery} />
                    </div>
                </section>
            </main>
        </>
    );
}