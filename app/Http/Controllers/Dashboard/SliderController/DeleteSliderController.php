<?php

namespace App\Http\Controllers\Dashboard\SliderController;

use App\Http\Controllers\Controller;
use App\Models\Slider;
use App\Services\FileService;
use Illuminate\Support\Facades\Log;

class DeleteSliderController extends Controller
{
    public function __construct(protected FileService $fileService) {}

    public function __invoke(Slider $slider)
    {
        try {
            if ($slider->image_path) {
                $this->fileService->destroy($slider->image_path);
            }

            $slider->delete();

            return redirect()
                ->route('dashboard.slider.index')
                ->with('success', 'Berhasil menghapus slider.');
        } catch (\Exception $e) {
            Log::error('Error : '.$e->getMessage());

            return redirect()
                ->route('dashboard.slider.index')
                ->with(
                    'error',
                    'Terjadi kesalahan sistem. Silahkan coba lagi.',
                );
        }
    }
}
