<?php

namespace App\Http\Controllers\Guest;

use App\Models\Achievement;
use App\Models\Gallery;
use App\Models\Post;
use App\Models\Slider;
use App\Support\PaginationFormatter;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class WelcomeController
{
    public function index(Request $request): Response
    {
        $sliders = Slider::select(["id", "title", "image_path", "sort_order"])
            ->where("is_active", true)
            ->orderByDesc("sort_order")
            ->get()
            ->each->append("image_url");

        $posts = Post::select([
            "id",
            "title",
            "slug",
            "excerpt",
            "image_path",
            "published_at",
            "status",
            "created_at",
        ])
            ->where("status", "published")
            ->orderByDesc("created_at")
            ->take(3)
            ->get()
            ->each->append("image_url");

        // Galleries (Galeri): ambil 4 terbaru berdasarkan created_at desc
        $galleries = Gallery::select([
            "id",
            "caption",
            "image_path",
            "is_published",
        ])
            ->where("is_published", true)
            ->orderByDesc("created_at")
            ->take(4)
            ->get()
            ->each->append("image_url");

        // Associative array untuk Pengumuman (belum ada tabel di DB)
        $announcements = [
            [
                "id" => 1,
                "title" => "Pengumuman Pengambilan Rapor",
                "content" =>
                    "Jadwal pengambilan rapor semester ganjil akan segera diumumkan.",
                "published_at" => "09 November 2024",
                "read_more_url" => "#",
            ],
            [
                "id" => 2,
                "title" => "Jadwal UKK Tahun Ajaran 2024/2025",
                "content" =>
                    "Pendaftaran ujian keluar akan dibuka pada 15 Desember 2024.",
                "published_at" => "01 Desember 2024",
                "read_more_url" => "#",
            ],
        ];

        // Associative array untuk Program (belum ada tabel di DB)
        $programs = [
            [
                "id" => 1,
                "title" => "OLIMPIADE SAINS NASIONAL",
                "image" => "/images/program-1.jpg",
                "description" =>
                    "Kompetisi tingkat nasional untuk siswa kelas V-VI.",
            ],
            [
                "id" => 2,
                "title" => "PERSATUAN PENJARINGAN",
                "image" => "/images/program-2.jpg",
                "description" =>
                    "Latihan dan kompetisi penjarakan antar madrasah.",
            ],
            [
                "id" => 3,
                "title" => "MUSABAQAH AL-QURAN",
                "image" => "/images/program-3.jpg",
                "description" => "Lomba hafalan dan tilawatil Quran.",
            ],
            [
                "id" => 4,
                "title" => "SEMINAR KEPASSWORDAN",
                "image" => "/images/program-4.jpg",
                "description" =>
                    "Diskusi dan workshop tentang pengembangan diri.",
            ],
        ];

        // Associative array untuk Ekstrakurikuler (belum ada tabel di DB)
        $ekskul = [
            [
                "id" => 1,
                "title" => "PRAMUKA",
                "image" => "/images/ekskul-1.jpg",
                "description" =>
                    "Pramuka untuk pengembangan karakter dan keteladanan.",
            ],
            [
                "id" => 2,
                "title" => "KARATE",
                "image" => "/images/ekskul-2.jpg",
                "description" => "Latihan bela diri untuk pengembangan fisik.",
            ],
            [
                "id" => 3,
                "title" => "PIANO",
                "image" => "/images/ekskul-3.jpg",
                "description" =>
                    "Kelas musik piano untuk pengembangan keterampilan seni.",
            ],
            [
                "id" => 4,
                "title" => "BASKET",
                "image" => "/images/ekskul-4.jpg",
                "description" => "Latihan bola basket untuk atlet masa depan.",
            ],
        ];

        return Inertia::render("guest/welcome/page", [
            "sliders" => $sliders,
            "posts" => $posts,
            "galleries" => $galleries,
            "announcements" => [
                "title" => "Pengumuman",
                "cards" => $announcements,
            ],
            "programs" => [
                "title" => "Program Unggulan",
                "cards" => $programs,
            ],
            "ekskul" => [
                "title" => "Ekstrakurikuler",
                "cards" => $ekskul,
            ],
        ]);
    }
}
