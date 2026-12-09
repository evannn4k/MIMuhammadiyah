<?php

namespace App\Http\Controllers\Dashboard\FacilityController;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\FacilityRequest\UpdateFacilityRequest;
use App\Models\Facility;
use App\Services\FileService;
use Illuminate\Support\Facades\Log;

class UpdateFacilityController extends Controller
{
    public function __construct(protected FileService $fileService) {}

    public function __invoke(UpdateFacilityRequest $request, Facility $facility)
    {
        $credentials = $request->validated();

        try {
            if ($request->hasFile("image_path")) {
                ["file_path" => $pathName] = $this->fileService->save(
                    "facility",
                    $credentials["image_path"],
                    $facility->image_path,
                );

                $credentials["image_path"] = $pathName;
            } else {
                unset($credentials["image_path"]);
            }

            $facility->update($credentials);

            return redirect()
                ->back()
                ->with("success", "Berhasil memperbarui data fasilitas.");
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
