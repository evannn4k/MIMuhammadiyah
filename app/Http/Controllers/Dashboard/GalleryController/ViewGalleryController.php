<?php

namespace App\Http\Controllers\Dashboard\GalleryController;

use App\Models\Gallery;
use App\Support\PaginationFormatter;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ViewGalleryController
{
    public function index(Request $request): Response
    {
        $search = $request->input('search');
        $category = $request->input('category');
        $isPublished = $request->input('is_published');
        $sort = $request->input('sort', 'created_at');
        $direction = $request->input('direction') === 'asc' ? 'asc' : 'desc';
        $perPage = max(1, min((int) ($request->input('per_page') ?? 10), 100));

        $allowedSorts = [
            'caption',
            'category',
            'taken_at',
            'is_published',
            'created_at',
        ];

        if (! in_array($sort, $allowedSorts, true)) {
            $sort = 'created_at';
        }

        $galleries = Gallery::query()
            ->when(
                $search,
                fn ($query) => $query->where('caption', 'ilike', "%{$search}%"),
            )
            ->when(
                $category,
                fn ($query) => $query->where('category', $category),
            )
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
            ->orderBy($sort, $direction)
            ->paginate($perPage)
            ->withQueryString()
            ->through(fn (Gallery $gallery) => $gallery->append('image_url'));

        $data = PaginationFormatter::format($galleries);

        return Inertia::render('dashboard/gallery/page', [
            'data' => $data,
            'filters' => $request->only([
                'search',
                'category',
                'is_published',
                'sort',
                'direction',
                'page',
                'per_page',
            ]),
        ]);
    }

    public function show(Gallery $gallery): Response
    {
        $data = $gallery
            ->load('uploader:id,name')
            ->append('image_url')
            ->toArray();

        return Inertia::render('dashboard/gallery/show', ['data' => $data]);
    }
}
