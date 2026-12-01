<?php

namespace App\Http\Controllers\Dashboard\PostController;

use App\Actions\GenerateUniqueSlugAction;
use App\Http\Controllers\Controller;
use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class CreatePostController extends Controller
{
    public function __construct(
        protected GenerateUniqueSlugAction $generateSlug,
    ) {}

    public function __invoke()
    {
        try {
            $title = "Tanpa Judul";

            $slug = $this->generateSlug->execute($title, Post::class);

            $initialPost = [
                "title" => $title,
                "slug" => $slug,
                "author_id" => Auth::user()->id,
            ];

            $post = Post::create($initialPost);

            return redirect()
                ->route("dashboard.post.show", ["slug" => $post->slug])
                ->with("success", "Berhasil menambahkan berita baru.");
        } catch (\Exception $e) {
            Log::error("Error : " . $e->getMessage());

            return redirect()
                ->back()
                ->with(
                    "error",
                    "Terjadi kesalahan sistem. Silahkan coba lagi.",
                );
        }
    }
}
