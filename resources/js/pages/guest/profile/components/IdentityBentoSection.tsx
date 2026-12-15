import { School, MapPin, User, Phone, Mail, Clock, Award, Globe } from "lucide-react";

export default function IdentityBentoSection({
    name,
    tagline,
    npsn,
    nsm,
    accreditation,
    accreditation_year,
    established_year,
    address,
    village,
    district,
    regency,
    province,
    postal_code,
    phone,
    whatsapp,
    email,
    headmaster_name,
}: {
    name: string;
    tagline: string;
    npsn: string;
    nsm: string;
    accreditation: string;
    accreditation_year: string;
    established_year: number;
    address: string;
    village: string;
    district: string;
    regency: string;
    province: string;
    postal_code: string;
    phone: string;
    whatsapp: string;
    email: string;
    headmaster_name: string;
}) {
    return (
        <section className="py-20 bg-slate-100/60" data-aos="fade-up" data-aos-delay="400">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-amber-300 font-semibold text-sm tracking-wider uppercase block mb-2">
                        IDENTITAS SEKOLAH
                    </span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-slate-900">
                        Informasi & Legalitas Resmi
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Box 1: Identitas Utama */}
                    <div className="bg-white rounded-3xl lg:rounded-4xl p-8 shadow-sm border border-slate-100 flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-primary flex items-center justify-center mb-6">
                                <School className="w-6 h-6" />
                            </div>
                            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">
                                Identitas Utama
                            </h4>
                            <h3 className="text-xl font-bold text-slate-900 mb-4">
                                {name}
                            </h3>
                        </div>
                        <div className="space-y-3 pt-4 border-t border-slate-100">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">NPSN</span>
                                <span className="font-semibold text-slate-800">{npsn}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">NSM</span>
                                <span className="font-semibold text-slate-800">{nsm}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Tahun Berdiri</span>
                                <span className="font-semibold text-slate-800">{established_year}</span>
                            </div>
                        </div>
                    </div>

                    {/* Box 2: Akreditasi & Legalitas */}
                    <div className="bg-white rounded-3xl lg:rounded-4xl p-8 shadow-sm border border-slate-100 flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6">
                                <Award className="w-6 h-6" />
                            </div>
                            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">
                                Akreditasi & Mutu
                            </h4>
                            <div className="flex items-center gap-4 mb-4">
                                <span className="text-3xl font-extrabold text-primary px-4 py-1.5 bg-emerald-50 rounded-2xl">
                                    {accreditation}
                                </span>
                                <span className="text-sm text-slate-600">
                                    Terakreditasi BAN-S/M sejak tahun {accreditation_year}
                                </span>
                            </div>
                        </div>
                        <div className="pt-4 border-t border-slate-100">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Status</span>
                                <span className="font-semibold text-emerald-600">Swasta / Terdaftar</span>
                            </div>
                        </div>
                    </div>

                    {/* Box 3: Pimpinan Sekolah */}
                    <div className="bg-white rounded-3xl lg:rounded-4xl p-8 shadow-sm border border-slate-100 flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                                <User className="w-6 h-6" />
                            </div>
                            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">
                                Pimpinan Madrasah
                            </h4>
                            <h3 className="text-lg font-bold text-slate-900 mb-1">
                                {headmaster_name}
                            </h3>
                            <p className="text-sm text-slate-500 mb-4">
                                Kepala Madrasah Ibtidaiyah
                            </p>
                        </div>
                        <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-400">
                            <Clock className="w-4 h-4" />
                            <span>Masa Bakti Aktif</span>
                        </div>
                    </div>

                    {/* Box 4: Alamat & Wilayah */}
                    <div className="bg-white rounded-3xl lg:rounded-4xl p-8 shadow-sm border border-slate-100 flex flex-col md:col-span-2 lg:col-span-2">
                        <div>
                            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-6">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">
                                Alamat & Wilayah
                            </h4>
                            <p className="text-slate-800 font-medium mb-4">
                                {address}, Desa {village}, Kec. {district}, Kab. {regency}, Prov. {province} {postal_code}
                            </p>
                        </div>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-100 text-xs">
                            <div>
                                <span className="text-slate-400 block">Kelurahan</span>
                                <span className="font-semibold text-slate-700">{village}</span>
                            </div>
                            <div>
                                <span className="text-slate-400 block">Kecamatan</span>
                                <span className="font-semibold text-slate-700">{district}</span>
                            </div>
                            <div>
                                <span className="text-slate-400 block">Kabupaten</span>
                                <span className="font-semibold text-slate-700">{regency}</span>
                            </div>
                            <div>
                                <span className="text-slate-400 block">Provinsi</span>
                                <span className="font-semibold text-slate-700">{province}</span>
                            </div>
                        </div>
                    </div>

                    {/* Box 5: Kontak & Komunikasi */}
                    <div className="bg-white rounded-3xl lg:rounded-4xl p-8 shadow-sm border border-slate-100 flex flex-col justify-between lg:col-span-1">
                        <div>
                            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-6">
                                <Phone className="w-6 h-6" />
                            </div>
                            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">
                                Kontak & Komunikasi
                            </h4>
                        </div>
                        <div className="space-y-3 pt-4 border-t border-slate-100 text-sm">
                            <div className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                                <span className="text-slate-700 font-medium">{phone}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Globe className="w-4 h-4 text-slate-400 shrink-0" />
                                <span className="text-slate-700 font-medium">{whatsapp}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                                <span className="text-slate-700 font-medium truncate">{email}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
