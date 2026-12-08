<?php

namespace App\Http\Controllers\Dashboard\SliderController;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\SliderRequest\UpdateSliderRequest;
use App\Models\Slider;
use App\Services\FileService;
use Illuminate\Support\Facades\Log;

class UpdateSliderController extends Controller
{
    public function __construct(protected FileService $fileService) {}

    public function __invoke(UpdateSliderRequest $request, Slider $slider)
    {
        $credentials = $request->validated();

        try {
            if ($request->hasFile('image_path')) {
                ['file_path' => $pathName] = $this->fileService->save(
                    'slider',
                    $credentials['image_path'],
                    $slider->image_path,
                );

                $credentials['image_path'] = $pathName;
            } else {
                unset($credentials['image_path']);
            }

            $slider->update($credentials);

            return redirect()
                ->back()
                ->with('success', 'Berhasil memperbarui slider.');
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
