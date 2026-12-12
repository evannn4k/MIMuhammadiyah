import { Card, CardContent } from "@/components/ui/card";

export default function Stats() {
    const statsData = [
        { value: "A", label: "Terakreditasi" },
        { value: "30+", label: "Tenaga Pendidik" },
        { value: "120+", label: "Siswa Aktif" },
        { value: "90+", label: "Prestasi Diraih" },
    ];

    return (
        <section className="bg-slate-50/50 py-12 border-y border-border">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {statsData.map((stat, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center justify-center text-center"
                        >
                            <span className="text-[32px] font-bold text-primary tracking-tight">
                                {stat.value}
                            </span>
                            <span className="text-[16px] lg:text-[18px] font-medium text-slate-600 mt-1">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
