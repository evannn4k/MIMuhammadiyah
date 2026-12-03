<?php

namespace App\Http\Controllers\Dashboard\AchievementController;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\AchievementRequest\CreateAchievementRequest;
use App\Models\Achievement;
use App\Services\FileService;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class CreateAchievementController extends Controller
{
    public function __construct(protected FileService $fileService) {}

    public function __invoke(CreateAchievementRequest $request)
    {
        $credentials = $request->validated();

        try {
            if ($request->hasFile("image_path")) {
                ["file_path" => $pathName] = $this->fileService->save(
                    "achievement",
                    $credentials["image_path"],
                );

                $credentials["image_path"] = $pathName;
            } else {
                unset($credentials["image_path"]);
            }

            if ($credentials["event_date"]) {
                $credentials["year"] = Carbon::parse(
                    $credentials["event_date"],
                )->year;
            }

            Achievement::create($credentials);

            return redirect()
                ->back()
                ->with("success", "Berhasil menambah prestasi.");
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
