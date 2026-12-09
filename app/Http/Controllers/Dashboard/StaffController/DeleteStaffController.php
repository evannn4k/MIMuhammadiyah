<?php

namespace App\Http\Controllers\Dashboard\StaffController;

use App\Http\Controllers\Controller;
use App\Models\Staff;
use App\Services\FileService;
use Illuminate\Support\Facades\Log;

class DeleteStaffController extends Controller
{
    public function __construct(protected FileService $fileService) {}

    public function __invoke(Staff $staff)
    {
        try {
            if ($staff->image_path) {
                $this->fileService->destroy($staff->image_path);
            }

            $staff->delete();

            return redirect()
                ->route("dashboard.staff.index")
                ->with("success", "Berhasil menghapus data guru & staf.");
        } catch (\Exception $e) {
            Log::error("Error : " . $e->getMessage());

            return redirect()
                ->route("dashboard.staff.index")
                ->with(
                    "error",
                    "Terjadi kesalahan sistem. Silahkan coba lagi.",
                );
        }
    }
}
