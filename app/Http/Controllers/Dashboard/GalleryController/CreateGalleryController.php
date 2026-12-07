<?php

namespace App\Http\Controllers\Dashboard\GalleryController;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\GalleryRequest\CreateGalleryRequest;
use App\Models\Gallery;
use App\Services\FileService;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class CreateGalleryController extends Controller
{
    public function __construct(protected FileService $fileService) {}

    public function __invoke(CreateGalleryRequest $request)
    {
        $credentials = $request->validated();

        try {
            ['file_path' => $pathName] = $this->fileService->save(
                'gallery',
                $credentials['image_path'],
            );

            $credentials['image_path'] = $pathName;
            $credentials['uploaded_by'] = Auth::id();

            Gallery::create($credentials);

            return redirect()
                ->back()
                ->with('success', 'Berhasil menambahkan foto galeri.');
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
