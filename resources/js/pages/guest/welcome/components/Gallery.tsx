import { GalleryCardProps } from "@/types/welcome";
import { GalleryCard } from "./GalleryCard";
import { SectionHeader } from "@/components/shared/section-header";

export default function Gallery({
    galleries,
}: {
    galleries: GalleryCardProps[];
}) {
    return (
        <section id="galeri" className="scroll-mt-16 py-12 bg-white">
            <div className="container mx-auto px-6">
                <SectionHeader
                    badge="Galeri Kegiatan"
                    title="Potret Setiap Momen Penuh Makna"
                    description="Kumpulan dokumentasi aktivitas sekolah yang menampilkan kebersamaan, semangat belajar, kreativitas dan nilai-nilai Islami."
                    secondary
                />

                <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
                    {galleries.map((gallery) => (
                        <GalleryCard
                            key={gallery.id}
                            image={gallery.image_url}
                            title={gallery.caption}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
