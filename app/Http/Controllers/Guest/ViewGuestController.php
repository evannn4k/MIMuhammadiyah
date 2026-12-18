<?php

namespace App\Http\Controllers\Guest;

use App\Models\Achievement;
use App\Models\Facility;
use App\Models\Gallery;
use App\Models\Post;
use App\Models\SchoolProfile;
use App\Models\Slider;
use App\Models\Staff;
use App\Services\FileService;
use App\Support\PaginationFormatter;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ViewGuestController
{
    public function __construct(protected FileService $fileService) {}

    public function welcome(Request $request): Response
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

    public function profile(): Response
    {
        $schoolProfile = SchoolProfile::first();

        $profileData = $schoolProfile ? $schoolProfile->toArray() : [];

        $fileFields = ["logo", "headmaster_photo", "org_structure_image"];

        foreach ($fileFields as $field) {
            $path = $profileData[$field] ?? null;

            if ($path) {
                $imageUrl = $this->fileService->get($path);
                $profileData[$field . "_url"] = $imageUrl;
            } else {
                $profileData[$field . "_url"] = null;
            }

            unset($profileData[$field]);
        }

        return Inertia::render("guest/profile/page", [
            "profile" => $profileData,
        ]);
    }

    public function contact(): Response
    {
        // TODO(backend): ganti data statis ini dengan sumber dari SchoolProfile.
        $contact = [
            "address" =>
                "Jl. Pendidikan No. 10, Langensari, Ungaran Barat, Kabupaten Semarang, Jawa Tengah 50517",
            "phone" => "(024) 6920000",
            "whatsapp" => "6281234567890",
            "email" => "info@sekolah.sch.id",
            "maps_embed_url" =>
                "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.7313726272064!2d110.33482897499768!3d-7.040823042961104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e708af42f881c3f%3A0x42c9a1f60cebc6ab!2sSMK%20Palapa%20Semarang!5e0!3m2!1sid!2sid!4v1796376764343!5m2!1sid!2sid",
            "social_links" => [
                "facebook" => "https://facebook.com/sekolah.official",
                "instagram" => "https://instagram.com/sekolah_official",
                "youtube" => "https://youtube.com/@sekolah_official",
                "tiktok" => "https://tiktok.com/@sekolah_official",
            ],
            "operating_hours" => [
                ["day" => "Senin - Jumat", "hours" => "07.00 - 16.00 WIB"],
                ["day" => "Sabtu - Minggu", "hours" => "Tutup"],
            ],
        ];

        return Inertia::render("guest/contact/page", [
            "contact" => $contact,
        ]);
    }

    public function post(Request $request): Response
    {
        $search = $request->input("search");
        $category = $request->input("category");

        $posts = Post::select([
            "id",
            "title",
            "slug",
            "excerpt",
            "category",
            
            "image_path",
            "published_at",
            "status",
            "is_pinned",
            "created_at",
        ])
            ->where("status", "published")
            ->where("published_at", "<=", now())
            ->when(
                $search,
                fn($query) => $query->where(function ($q) use ($search) {
                    $q->where("title", "ilike", "%{$search}%")->orWhere(
                        "excerpt",
                        "ilike",
                        "%{$search}%",
                    );
                }),
            )
            ->when(
                $category,
                fn($query) => $query->where("category", $category),
            )
            ->orderByDesc("is_pinned")
            ->orderByDesc("published_at")
            ->paginate(9)
            ->onEachSide(1)
            ->withQueryString()
            ->through(fn(Post $post) => $post->append("image_url"));

        $data = PaginationFormatter::format($posts);

        return Inertia::render("guest/post/page", [
            "data" => $data,
            "filters" => $request->only(["search", "category", "page"]),
        ]);
    }

    public function gallery(Request $request): Response
    {
        $search = $request->input("search");
        $category = $request->input("category");
        $year = $request->input("year");
        $perPage = 12;

        $galleries = Gallery::select([
            "id",
            "caption",
            "image_path",
            "category",
            "taken_at",
            "is_published",
        ])
            ->where("is_published", true)
            ->when(
                $search,
                fn($query) => $query->where("caption", "ilike", "%{$search}%"),
            )
            ->when(
                $category,
                fn($query) => $query->where("category", $category),
            )
            ->when($year, fn($query) => $query->whereYear("taken_at", $year))
            ->orderByDesc("taken_at")
            ->orderByDesc("created_at")
            ->paginate($perPage)
            ->onEachSide(1)
            ->withQueryString()
            ->through(fn(Gallery $gallery) => $gallery->append("image_url"));

        $data = PaginationFormatter::format($galleries);

        return Inertia::render("guest/gallery/page", [
            "data" => $data,
            "filters" => $request->only(["search", "category", "year", "page"]),
        ]);
    }

    public function staff(Request $request): Response
    {
        $type = $request->input("type");

        $staff = Staff::select([
            "id",
            "name",
            "nip_nuptk",
            "type",
            "image_path",
            "position",
            "education",
            "bio",
        ])
            ->where("is_active", true)
            ->when($type, fn($query) => $query->where("type", $type))
            ->orderBy("name")
            ->paginate(8)
            ->withQueryString()
            ->through(fn(Staff $staff) => $staff->append("image_url"));

        $data = PaginationFormatter::format($staff);

        return Inertia::render("guest/staff/page", [
            "data" => $data,
            "filters" => $request->only(["type", "page"]),
        ]);
    }

    public function facility(Request $request): Response
    {
        $search = $request->input("search");
        $condition = $request->input("condition");

        $facilities = Facility::select([
            "id",
            "name",
            "description",
            "image_path",
            "capacity",
            "condition",
        ])
            ->where("is_active", true)
            ->when(
                $search,
                fn($query) => $query->where(function ($q) use ($search) {
                    $q->where("name", "ilike", "%{$search}%")->orWhere(
                        "description",
                        "ilike",
                        "%{$search}%",
                    );
                }),
            )
            ->when(
                $condition && $condition !== "all",
                fn($query) => $query->where("condition", $condition),
            )
            ->orderBy("name")
            ->paginate(8)
            ->onEachSide(1)
            ->withQueryString()
            ->through(fn(Facility $facility) => $facility->append("image_url"));

        $data = PaginationFormatter::format($facilities);

        return Inertia::render("guest/facility/page", [
            "data" => $data,
            "filters" => $request->only(["search", "condition", "page"]),
        ]);
    }

    public function achievement(Request $request): Response
    {
        $search = $request->input("search");
        $category = $request->input("category");
        $year = $request->input("year");

        $achievements = Achievement::select([
            "id",
            "title",
            "category",
            "level",
            "rank",
            "recipient_type",
            "recipient_name",
            "organizer",
            "event_date",
            "description",
            "image_path",
            "is_published",
        ])
            ->when(
                $search,
                fn($query) => $query->where(function ($q) use ($search) {
                    $q->where("title", "ilike", "%{$search}%")->orWhere(
                        "description",
                        "ilike",
                        "%{$search}%",
                    );
                }),
            )
            ->when(
                $category,
                fn($query) => $query->where("category", $category),
            )
            ->when($year, fn($query) => $query->whereYear("event_date", $year))
            ->where("is_published", true)
            ->orderByDesc("event_date")
            ->paginate(10)
            ->onEachSide(1)
            ->withQueryString()
            ->through(
                fn(Achievement $achievement) => $achievement->append(
                    "image_url",
                    "year",
                ),
            );

        $data = PaginationFormatter::format($achievements);

        return Inertia::render("guest/achievement/page", [
            "data" => $data,
            "filters" => $request->only(["search", "category", "year", "page"]),
        ]);
    }

    public function showPost(string $slug): Response
    {
        $post = Post::with(["author" => fn($q) => $q->select(["id", "name"])])
            ->where("slug", $slug)
            ->where("status", "published")
            ->firstOrFail();

        $post->increment("views_count");
        $post->append("image_url");

        $otherPosts = Post::with([
            "author" => fn($q) => $q->select(["id", "name"]),
        ])
            ->select(["id", "title", "slug", "excerpt", "published_at"])
            ->where("status", "published")
            ->where("slug", "!=", $slug)
            ->orderByDesc("published_at")
            ->take(3)
            ->get()
            ->each->append("image_url");

        return Inertia::render("guest/post/show", [
            "post" => $post,
            "otherPosts" => $otherPosts,
        ]);
    }
}
