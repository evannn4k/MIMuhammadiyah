<?php

namespace App\Http\Controllers\Dashboard\PostController;

use App\Http\Controllers\Controller;
use App\Models\Post;
use App\Services\FileService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class DeletePostController extends Controller
{
    protected FileService $fileService;

    public function __construct(FileService $fileService)
    {
        $this->fileService = $fileService;
    }

    public function __invoke(Request $request, string $slug)
    {
        try {
            $post = Post::where('slug', $slug)->firstOrFail();

            if ($post->image_path) {
                $this->fileService->destroy($post->image_path);
            }

            $post->delete();

            return redirect()
                ->route('dashboard.post.index')
                ->with('success', 'Berhasil menghapus berita.');
        } catch (\Exception $e) {
            Log::error('Error : '.$e->getMessage());

            return redirect()
                ->route('dashboard.post.index')
                ->with(
                    'error',
                    'Terjadi kesalahan sistem. Silahkan coba lagi.',
                );
        }
    }
}
