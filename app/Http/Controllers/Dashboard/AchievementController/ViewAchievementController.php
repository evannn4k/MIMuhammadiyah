<?php

namespace App\Http\Controllers\Dashboard\AchievementController;

use App\Models\Achievement;
use App\Support\PaginationFormatter;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ViewAchievementController
{
    public function index(Request $request): Response
    {
        $search = $request->input('search');
        $category = $request->input('category');
        $level = $request->input('level');
        $recipientType = $request->input('recipient_type');
        $year = $request->input('year');
        $isPublished = $request->input('is_published');
        $perPage = $request->input('per_page') ?? 10;

        $categoryMap = [
            'Akademik' => 'akademik',
            'Non-Akademik' => 'non_akademik',
            'Olahraga' => 'olahraga',
            'Seni & Budaya' => 'seni',
            'Keagamaan' => 'keagamaan',
        ];

        $levelMap = [
            'Sekolah' => 'sekolah',
            'Kecamatan' => 'kecamatan',
            'Kabupaten / Kota' => 'kabupaten',
            'Provinsi' => 'provinsi',
            'Nasional' => 'nasional',
            'Internasional' => 'internasional',
        ];

        $achievements = Achievement::query()
            ->when(
                $search !== '',
                fn ($query) => $query->where(function ($q) use ($search) {
                    $q->where('title', 'ilike', "%{$search}%")
                        ->orWhere('recipient_name', 'ilike', "%{$search}%")
                        ->orWhere('organizer', 'ilike', "%{$search}%");
                }),
            )
            ->when(
                $category,
                fn ($query) => $query->where(
                    'category',
                    $categoryMap[$category] ?? $category,
                ),
            )
            ->when(
                $level,
                fn ($query) => $query->where(
                    'level',
                    $levelMap[$level] ?? $level,
                ),
            )
            ->when(
                $recipientType,
                fn ($query) => $query->where('recipient_type', $recipientType),
            )
            ->when($year, fn ($query) => $query->whereYear('event_date', $year))
            ->when(
                $isPublished !== null &&
                    $isPublished !== '' &&
                    $isPublished !== 'all',
                function ($query) use ($isPublished) {
                    $published = filter_var(
                        $isPublished,
                        FILTER_VALIDATE_BOOLEAN,
                        FILTER_NULL_ON_FAILURE,
                    );
                    if ($published !== null) {
                        $query->where('is_published', $published);
                    }
                },
            )
            ->orderBy('created_at', 'desc')
            ->paginate($perPage)
            ->withQueryString()
            ->through(
                fn (Achievement $achievement) => $achievement->append(
                    'image_url',
                ),
            );

        $data = PaginationFormatter::format($achievements);

        $filters = $request->only([
            'search',
            'category',
            'level',
            'recipient_type',
            'year',
            'is_published',
            'page',
            'per_page',
        ]);

        return Inertia::render('dashboard/achievement/page', [
            'data' => $data,
            'filters' => $filters,
        ]);
    }

    public function show(Request $request, Achievement $achievement): Response
    {
        $achievement->append('image_url');

        return Inertia::render('dashboard/achievement/show', [
            'achievement' => $achievement,
        ]);
    }
}
