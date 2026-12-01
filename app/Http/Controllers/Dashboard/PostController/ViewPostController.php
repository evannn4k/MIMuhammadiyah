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
        $posts = Post::with([
            "author" => fn($q) => $q->select(["id", "name"]),
        ])
            ->select([
                "id",
                "author_id",
                "slug",
                "title",
                "excerpt",
                "image_path",
                "status",
                "category",
                "published_at",
                "is_pinned",
            ])
            ->orderBy("is_pinned", "desc")
            ->paginate(10)
            ->withQueryString()
            ->through(fn(Post $post) => $post->append("image_url"));

        $data = PaginationFormatter::format($posts);

        return Inertia::render("post/page", [
            "data" => $data,
            "filters" => $request->only([
                "search",
                "category",
                "page",
                "per_page",
            ]),
        ]);
    }

    public function show(string $slug): Response
    {
        $data = Post::where("slug", $slug)
            ->first()
            ->append("image_url")
            ->toArray();

        return Inertia::render("post/show", ["data" => $data]);
    }
}
