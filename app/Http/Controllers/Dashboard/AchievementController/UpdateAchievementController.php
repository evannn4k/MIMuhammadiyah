<?php

namespace App\Http\Controllers\Dashboard\AchievementController;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\AchievementRequest\UpdateAchievementRequest;
use App\Models\Achievement;
use App\Services\FileService;
use Carbon\Carbon;
use Illuminate\Support\Facades\Log;

class UpdateAchievementController extends Controller
{
    public function __construct(protected FileService $fileService) {}

    public function __invoke(UpdateAchievementRequest $request, Achievement $achievement)
    {
        $credentials = $request->validated();

        try {
            if ($request->hasFile('image_path')) {
                ['file_path' => $pathName] = $this->fileService->save(
                    'achievement',
                    $credentials['image_path'],
                    $achievement->image_path,
                );

                $credentials['image_path'] = $pathName;
            } else {
                unset($credentials['image_path']);
            }

            $achievement->update($credentials);

            return redirect()
                ->back()
                ->with('success', 'Berhasil memperbarui prestasi.');
        } catch (\Exception $e) {
            Log::error('Error : ' . $e->getMessage());

            return redirect()
                ->back()
                ->with('error', 'Terjadi kesalahan sistem. Silahkan coba lagi.');
        }
    }
}
