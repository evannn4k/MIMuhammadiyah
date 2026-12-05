<?php

namespace App\Http\Controllers\Dashboard\AchievementController;

use App\Http\Controllers\Controller;
use App\Models\Achievement;
use App\Services\FileService;
use Illuminate\Support\Facades\Log;

class DeleteAchievementController extends Controller
{
    public function __construct(protected FileService $fileService) {}

    public function __invoke(Achievement $achievement)
    {
        try {
            if ($achievement->image_path) {
                $this->fileService->destroy($achievement->image_path);
            }

            $achievement->delete();

            return redirect()
                ->route('dashboard.achievement.index')
                ->with('success', 'Berhasil menghapus prestasi.');
        } catch (\Exception $e) {
            Log::error('Error : ' . $e->getMessage());

            return redirect()
                ->route('dashboard.achievement.index')
                ->with('error', 'Terjadi kesalahan sistem. Silahkan coba lagi.');
        }
    }
}
