import { BookOpen, Award, Shield, Activity, Heart, Sparkles } from "lucide-react";

export type Program = {
    id: number;
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
};

export const programs: Program[] = [
    {
        id: 1,
        title: "Sholat Dhuha",
        description: "Pembiasaan sholat dhuha sebelum memulai pembelajaran.",
        icon: BookOpen,
    },
    {
        id: 2,
        title: "Adzan",
        description: "Mengasah kemampuan siswa menjadi muadzin.",
        icon: Activity,
    },
    {
        id: 3,
        title: "Sholat Dhuhur Berjamaah",
        description: "Pembiasaan sholat dhuhur berjamaah setiap hari.",
        icon: Shield,
    },
    {
        id: 4,
        title: "Kultum",
        description: "Kesempatan menempa mental; menjadi khatib sholat Jumat.",
        icon: Award,
    },
    {
        id: 5,
        title: "Dzikir Al-Matsurat",
        description: "Siswa tidak hanya menghafal, tetapi juga mengamalkan.",
        icon: Heart,
    },
    {
        id: 6,
        title: "Jalan Sehat",
        description: "Rutinitas menyenangkan setiap Jumat pagi dalam aspek jasmani.",
        icon: Sparkles,
    },
];