<?php

namespace App\Http\Controllers\Dashboard\GalleryController;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\GalleryRequest\UpdateGalleryRequest;
use App\Models\Gallery;
use App\Services\FileService;
use Illuminate\Support\Facades\Log;

class UpdateGalleryController extends Controller
{
    public function __construct(protected FileService $fileService) {}

    public function __invoke(UpdateGalleryRequest $request, Gallery $gallery)
    {
        $credentials = $request->validated();

        try {
            if ($request->hasFile('image_path')) {
                ['file_path' => $pathName] = $this->fileService->save(
                    'gallery',
                    $credentials['image_path'],
                    $gallery->image_path,
                );

                $credentials['image_path'] = $pathName;
            } else {
                unset($credentials['image_path']);
            }

            $gallery->update($credentials);

            return redirect()
                ->back()
                ->with('success', 'Berhasil memperbarui foto galeri.');
        } catch (\Exception $e) {
            Log::error('Error : '.$e->getMessage());

            return redirect()
                ->back()
                ->with(
                    'error',
                    'Terjadi kesalahan sistem. Silahkan coba lagi.',
                );
        }
    }
}
