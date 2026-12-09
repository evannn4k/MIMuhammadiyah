<?php

namespace App\Http\Controllers\Dashboard\FacilityController;

use App\Http\Controllers\Controller;
use App\Models\Facility;
use App\Services\FileService;
use Illuminate\Support\Facades\Log;

class DeleteFacilityController extends Controller
{
    public function __construct(protected FileService $fileService) {}

    public function __invoke(Facility $facility)
    {
        try {
            if ($facility->image_path) {
                $this->fileService->destroy($facility->image_path);
            }

            $facility->delete();

            return redirect()
                ->route("dashboard.facility.index")
                ->with("success", "Berhasil menghapus data fasilitas.");
        } catch (\Exception $e) {
            Log::error("Error : " . $e->getMessage());

            return redirect()
                ->route("dashboard.facility.index")
                ->with(
                    "error",
                    "Terjadi kesalahan sistem. Silahkan coba lagi.",
                );
        }
    }
}
