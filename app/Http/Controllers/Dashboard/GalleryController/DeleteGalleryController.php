<?php

namespace App\Http\Controllers\Dashboard\GalleryController;

use App\Http\Controllers\Controller;
use App\Models\Gallery;
use App\Services\FileService;
use Illuminate\Support\Facades\Log;

class DeleteGalleryController extends Controller
{
    public function __construct(protected FileService $fileService) {}

    public function __invoke(Gallery $gallery)
    {
        try {
            if ($gallery->image_path) {
                $this->fileService->destroy($gallery->image_path);
            }

            $gallery->delete();

            return redirect()
                ->route('dashboard.gallery.index')
                ->with('success', 'Berhasil menghapus foto galeri.');
        } catch (\Exception $e) {
            Log::error('Error : '.$e->getMessage());

            return redirect()
                ->route('dashboard.gallery.index')
                ->with(
                    'error',
                    'Terjadi kesalahan sistem. Silahkan coba lagi.',
                );
        }
    }
}
