import { MapPin, ExternalLink } from "lucide-react";

interface LocationSectionProps {
    maps_embed_url?: string;
}

export default function LocationSection({ maps_embed_url }: LocationSectionProps) {
    return (
        <section className="py-20 bg-slate-100/60" data-aos="fade-up" data-aos-delay="600">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-amber-300 font-semibold text-sm tracking-wider uppercase block mb-2">
                        LOKASI KAMI
                    </span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-slate-900">
                        Temukan Kami di Peta
                    </h2>
                </div>

                <div className="rounded-3xl lg:rounded-4xl overflow-hidden shadow-sm border border-slate-200 bg-white">
                    {maps_embed_url ? (
                        <iframe
                            src={maps_embed_url}
                            className="w-full h-[450px] border-0"
                            allowFullScreen
                            loading="lazy"
                        />
                    ) : (
                        <div className="p-12 text-center">
                            <MapPin className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-slate-800 mb-2">Peta Belum Tersedia</h3>
                            <p className="text-slate-500 mb-6">Silakan kunjungi langsung alamat sekolah kami.</p>
                            <a
                                href="https://www.google.com/maps"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full text-sm font-semibold hover:bg-primary-dark transition-colors"
                            >
                                <span>Buka di Google Maps</span>
                                <ExternalLink className="w-4 h-4" />
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
