<?php

namespace App\Http\Controllers\Dashboard\AnnouncementController;

use App\Models\Announcement;
use App\Support\PaginationFormatter;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ViewAnnouncementController
{
    public function index(Request $request): Response
    {
        $search = $request->input('search');
        $period = $request->input('period');
        $perPage = max(1, min((int) $request->input('per_page', 10), 100));

        $announcements = Announcement::with([
            'author' => fn ($query) => $query->select(['id', 'name']),
        ])
            ->select([
                'id',
                'author_id',
                'title',
                'content',
                'start_date',
                'end_date',
                'created_at',
            ])
            ->when(
                filled($search),
                fn ($query) => $query->where(function ($query) use ($search) {
                    $query
                        ->whereLike('title', "%{$search}%")
                        ->orWhereLike('content', "%{$search}%");
                }),
            )
            ->when(
                $period === 'active',
                fn ($query) => $query
                    ->whereDate('start_date', '<=', today())
                    ->whereDate('end_date', '>=', today()),
            )
            ->when(
                $period === 'upcoming',
                fn ($query) => $query->whereDate('start_date', '>', today()),
            )
            ->when(
                $period === 'ended',
                fn ($query) => $query->whereDate('end_date', '<', today()),
            )
            ->orderByDesc('start_date')
            ->orderByDesc('id')
            ->paginate($perPage)
            ->withQueryString()
            ->through(
                fn (Announcement $announcement) => $announcement->append(
                    'content_excerpt',
                ),
            );

        $data = PaginationFormatter::format($announcements);

        return Inertia::render('dashboard/announcement/page', [
            'data' => $data,
            'filters' => $request->only([
                'search',
                'period',
                'page',
                'per_page',
            ]),
        ]);
    }
}
