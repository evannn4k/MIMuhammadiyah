import { Card, CardContent, CardGlass } from "@/components/ui/card";

export default function Profil() {
    return (
        <section id="profil" className="bg-primary py-20 text-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
                    <div className="flex flex-col gap-6 lg:w-1/2">
                        <span className="text-[16px] font-semibold text-amber-300 tracking-wider uppercase">
                            Profil Sekolah
                        </span>
                        <h2 className="text-[30px] lg:text-[34px] font-semibold leading-tight font-sans">
                            Mengenal Lebih Dekat tentang Sekolah Kami
                        </h2>
                        <p className="text-[16px] lg:text-[18px] leading-relaxed text-slate-100 font-sans">
                            Madrasah Ibtidaiyah Muhammadiyah Gempolsewu
                            berdedikasi tinggi untuk memberikan pendidikan
                            terbaik berlandaskan nilai-nilai keislaman,
                            menumbuhkan karakter mulia, serta mengoptimalkan
                            potensi akademik dan non-akademik peserta didik.
                        </p>
                    </div>

                    <div className="flex flex-col gap-6 lg:w-1/2">
                        <CardGlass className="p-8 rounded-4xl">
                            <CardContent className="p-0">
                                <h3 className="mb-3 text-[20px] font-semibold text-amber-300">
                                    Visi
                                </h3>
                                <p className="text-[16px] text-slate-100 leading-relaxed">
                                    Terwujudnya generasi yang cerdas, kreatif,
                                    berakhlak mulia, dan unggul dalam prestasi
                                    berdasarkan nilai-nilai Islam.
                                </p>
                            </CardContent>
                        </CardGlass>

                        <CardGlass className="p-8 rounded-4xl">
                            <CardContent className="p-0">
                                <h3 className="mb-3 text-[20px] font-semibold text-amber-300">
                                    Misi
                                </h3>
                                <ul className="list-disc pl-5 text-[16px] text-slate-100 space-y-2 leading-relaxed">
                                    <li>
                                        Melaksanakan pembelajaran aktif,
                                        inovatif, kreatif, dan menyenangkan.
                                    </li>
                                    <li>
                                        Menanamkan nilai keimanan dan ketakwaan
                                        melalui pembiasaan ibadah sehari-hari.
                                    </li>
                                    <li>
                                        Mengembangkan potensi bakat dan minat
                                        siswa melalui berbagai kegiatan
                                        ekstrakurikuler.
                                    </li>
                                </ul>
                            </CardContent>
                        </CardGlass>
                    </div>
                </div>
            </div>
        </section>
    );
}
