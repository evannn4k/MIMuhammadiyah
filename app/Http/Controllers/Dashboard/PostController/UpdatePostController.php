<?php

namespace App\Http\Controllers\Dashboard\PostController;

use App\Actions\GenerateUniqueSlugAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\PostRequest\UpdatePostRequest;
use App\Models\Post;
use App\Services\FileService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class UpdatePostController extends Controller
{
    public function __construct(
        protected FileService $fileService,
        protected GenerateUniqueSlugAction $generateSlug,
    ) {}

    public function __invoke(UpdatePostRequest $request, string $slug)
    {
        $credentials = $request->validated();

        try {
            $post = Post::where("slug", $slug)->firstOrFail();

            if ($request->hasFile("image_path")) {
                ["file_path" => $pathName] = $this->fileService->save(
                    "post",
                    $credentials["image_path"],
                    $post->image_path,
                );

                $credentials["image_path"] = $pathName;
            } else {
                unset($credentials["image_path"]);
            }

            if ($post->title != $credentials["title"]) {
                $slug = $this->generateSlug->execute(
                    $credentials["title"],
                    Post::class,
                );

                $credentials["slug"] = $slug;
            }

            $post->update($credentials);

            return redirect()
                ->route("dashboard.post.show", ["slug" => $post->slug])
                ->with("success", "Berhasil mengedit berita.");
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
