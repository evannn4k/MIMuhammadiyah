import { GalleryCardProps } from "@/types/welcome";
import { GalleryCard } from "./GalleryCard";

export default function Gallery({
    galleries,
}: {
    galleries: GalleryCardProps[];
}) {
    return (
        <section id="galeri" className="scroll-mt-16 py-12 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="text-sm font-semibold text-amber-300 tracking-wider uppercase">
                        Galeri Kegiatan
                    </span>
                    <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-primary mt-3 font-sans">
                        Potret Setiap Momen Penuh Makna
                    </h2>
                    <p className="text-slate-600 mt-2 text-base">
                        Kumpulan dokumentasi aktivitas sekolah yang menampilkan
                        kebersamaan, semangat belajar, kreativitas dan
                        nilai-nilai Islami.
                    </p>
                </div>

                <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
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
