<?php

namespace App\Http\Controllers\Dashboard\AchievementController;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\AchievementRequest\TogglePublicationAchievementRequest;
use App\Models\Achievement;
use Illuminate\Support\Facades\Log;

class TogglePublicationAchievementController extends Controller
{
    public function __invoke(
        TogglePublicationAchievementRequest $request,
        Achievement $achievement,
    ) {
        $credentials = $request->validated();

        try {
            $achievement->update($credentials);

            return redirect()
                ->back()
                ->with(
                    "success",
                    "Berhasil mengubah status publikasi prestasi.",
                );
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
