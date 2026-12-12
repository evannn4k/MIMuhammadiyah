<?php

namespace App\Http\Controllers\Dashboard\PostController;

use App\Models\Post;
use App\Support\PaginationFormatter;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ViewPostController
{
    public function index(Request $request): Response
    {
        $search = $request->input('search');
        $category = $request->input('category');
        $status = $request->input('status');
        $perPage = $request->input('per_page') ?? 10;

        $posts = Post::with([
            'author' => fn ($q) => $q->select(['id', 'name']),
        ])
            ->select([
                'id',
                'author_id',
                'slug',
                'title',
                'excerpt',
                'image_path',
                'status',
                'category',
                'published_at',
                'is_pinned',
            ])
            ->when(
                $search,
                fn ($query) => $query->where(function ($q) use ($search) {
                    $q->where('title', 'ilike', "%{$search}%")->orWhere(
                        'excerpt',
                        'ilike',
                        "%{$search}%",
                    );
                }),
            )
            ->when(
                $category,
                fn ($query) => $query->where('category', $category),
            )
            ->when($status, fn ($query) => $query->where('status', $status))
            ->orderBy('is_pinned', 'desc')
            ->paginate($perPage)
            ->withQueryString()
            ->through(fn (Post $post) => $post->append('image_url'));

        $data = PaginationFormatter::format($posts);

        return Inertia::render('dashboard/post/page', [
            'data' => $data,
            'filters' => $request->only([
                'search',
                'category',
                'status',
                'page',
                'per_page',
            ]),
        ]);
    }

    public function show(string $slug): Response
    {
        $data = Post::where('slug', $slug)
            ->first()
            ->append('image_url')
            ->toArray();

        return Inertia::render('dashboard/post/show', ['data' => $data]);
    }
}
