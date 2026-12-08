<?php

namespace App\Http\Controllers\Dashboard\SliderController;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\SliderRequest\TogglePublicationSliderRequest;
use App\Models\Slider;
use Illuminate\Support\Facades\Log;

class TogglePublicationSliderController extends Controller
{
    public function __invoke(
        TogglePublicationSliderRequest $request,
        Slider $slider,
    ) {
        $credentials = $request->validated();

        try {
            $slider->update($credentials);

            return redirect()
                ->back()
                ->with(
                    'success',
                    'Berhasil mengubah status publikasi slider.',
                );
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
