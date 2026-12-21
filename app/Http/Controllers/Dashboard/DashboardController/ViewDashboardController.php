<?php

namespace App\Http\Controllers\Dashboard\DashboardController;

use App\Models\Achievement;
use App\Models\Announcement;
use App\Models\ContactMessage;
use App\Models\Post;
use App\Models\Slider;
use App\Models\Staff;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class ViewDashboardController
{
    private const ACHIEVEMENT_LEVELS = [
        'sekolah' => 'Sekolah',
        'kecamatan' => 'Kecamatan',
        'kabupaten' => 'Kabupaten / Kota',
        'provinsi' => 'Provinsi',
        'nasional' => 'Nasional',
        'internasional' => 'Internasional',
    ];

    private const MONTH_LABELS = [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'Mei',
        'Jun',
        'Jul',
        'Agu',
        'Sep',
        'Okt',
        'Nov',
        'Des',
    ];

    public function index(): Response
    {
        $postStatus = Post::query()
            ->selectRaw('status, count(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        $postStatusCounts = [
            'draft' => (int) ($postStatus['draft'] ?? 0),
            'published' => (int) ($postStatus['published'] ?? 0),
            'archived' => (int) ($postStatus['archived'] ?? 0),
        ];

        $messageCounts = ContactMessage::query()
            ->selectRaw(
                "count(*) as total, sum(case when status = 'new' then 1 else 0 end) as new_count",
            )
            ->first();

        $achievementCounts = Achievement::query()
            ->selectRaw(
                'count(*) as total, sum(case when is_published then 1 else 0 end) as published_count',
            )
            ->first();

        $summary = [
            'posts_published' => $postStatusCounts['published'],
            'posts_draft' => $postStatusCounts['draft'],
            'posts_archived' => $postStatusCounts['archived'],
            'messages_new' => (int) $messageCounts->new_count,
            'messages_total' => (int) $messageCounts->total,
            'achievements_published' => (int) $achievementCounts->published_count,
            'achievements_total' => (int) $achievementCounts->total,
            'staff_active' => Staff::query()->where('is_active', true)->count(),
        ];

        $monthExpression = DB::connection()->getDriverName() === 'sqlite'
            ? "strftime('%Y-%m', published_at)"
            : "to_char(published_at, 'YYYY-MM')";

        $monthStart = now()->startOfMonth()->subMonths(11);
        $monthlyPosts = Post::query()
            ->where('status', 'published')
            ->where('published_at', '>=', $monthStart)
            ->selectRaw("{$monthExpression} as month, count(*) as total")
            ->groupByRaw($monthExpression)
            ->pluck('total', 'month');

        $postsMonthly = collect(range(0, 11))
            ->map(function (int $offset) use ($monthStart, $monthlyPosts) {
                $date = $monthStart->copy()->addMonths($offset);
                $key = $date->format('Y-m');

                return [
                    'month' => $key,
                    'label' => self::MONTH_LABELS[$date->month - 1],
                    'total' => (int) ($monthlyPosts[$key] ?? 0),
                ];
            })
            ->all();

        $levelCounts = Achievement::query()
            ->where('is_published', true)
            ->selectRaw('level, count(*) as total')
            ->groupBy('level')
            ->pluck('total', 'level');

        $achievementsByLevel = collect(self::ACHIEVEMENT_LEVELS)
            ->map(fn (string $label, string $key) => [
                'level' => $label,
                'total' => (int) ($levelCounts[$key] ?? 0),
            ])
            ->values()
            ->all();

        $latestMessages = ContactMessage::query()
            ->latest()
            ->limit(5)
            ->get(['id', 'name', 'subject', 'status', 'created_at'])
            ->map(fn (ContactMessage $message) => [
                'id' => $message->id,
                'name' => $message->name,
                'subject' => $message->subject,
                'status' => $message->status,
                'created_at' => $message->created_at?->toISOString(),
            ])
            ->all();

        $popularPosts = Post::query()
            ->where('status', 'published')
            ->orderByDesc('views_count')
            ->limit(5)
            ->get(['id', 'slug', 'title', 'views_count', 'published_at'])
            ->map(fn (Post $post) => [
                'id' => $post->id,
                'slug' => $post->slug,
                'title' => $post->title,
                'views_count' => (int) $post->views_count,
                'published_at' => $post->published_at?->format('Y-m-d'),
            ])
            ->all();

        $attention = [
            'posts_draft' => $postStatusCounts['draft'],
            'messages_new' => $summary['messages_new'],
            'sliders_expiring' => Slider::query()
                ->where('is_active', true)
                ->whereNotNull('ends_at')
                ->whereBetween('ends_at', [now(), now()->addDays(7)])
                ->count(),
            'announcements_ending' => Announcement::query()
                ->whereBetween('end_date', [today(), today()->addDays(7)])
                ->count(),
        ];

        return Inertia::render('dashboard/page', [
            'summary' => $summary,
            'posts_monthly' => $postsMonthly,
            'achievements_by_level' => $achievementsByLevel,
            'post_status' => [
                ['status' => 'draft', 'total' => $postStatusCounts['draft']],
                ['status' => 'published', 'total' => $postStatusCounts['published']],
                ['status' => 'archived', 'total' => $postStatusCounts['archived']],
            ],
            'latest_messages' => $latestMessages,
            'popular_posts' => $popularPosts,
            'attention' => $attention,
        ]);
    }
}
