<?php

namespace App\Http\Controllers\Dashboard\SliderController;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\SliderRequest\CreateSliderRequest;
use App\Models\Slider;
use App\Services\FileService;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class CreateSliderController extends Controller
{
    public function __construct(protected FileService $fileService) {}

    public function __invoke(CreateSliderRequest $request)
    {
        $credentials = $request->validated();

        try {
            ['file_path' => $pathName] = $this->fileService->save(
                'slider',
                $credentials['image_path'],
            );

            $credentials['image_path'] = $pathName;
            $credentials['uploaded_by'] = Auth::id();

            $lastOrder = Slider::max('sort_order') ?? 0;

            $credentials['sort_order'] = $lastOrder + 1;

            Slider::create($credentials);

            return redirect()
                ->back()
                ->with('success', 'Berhasil menambahkan slider.');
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
