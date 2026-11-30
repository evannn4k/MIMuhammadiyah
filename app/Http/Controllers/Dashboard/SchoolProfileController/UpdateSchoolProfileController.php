<?php

namespace App\Http\Controllers\Dashboard\SchoolProfileController;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\SchoolProfileRequest\UpdateSchoolProfileRequest;
use App\Models\SchoolProfile;
use App\Services\FileService;
use Illuminate\Support\Facades\Log;

class UpdateSchoolProfileController extends Controller
{
    public function __construct(protected FileService $fileService) {}

    public function __invoke(
        UpdateSchoolProfileRequest $request,
        SchoolProfile $schoolProfile,
    ) {
        $credentials = $request->validated();

        try {
            $fileFields = ["logo", "headmaster_photo", "org_structure_image"];
            
            foreach ($fileFields as $field) {
                if ($request->hasFile($field)) {
                    ["file_path" => $pathName] = $this->fileService->save(
                        "school-profile",
                        $credentials[$field],
                    );

                    $credentials[$field] = $pathName;
                }
            }

            $schoolProfile->update($credentials);

            return redirect()
                ->back()
                ->with("success", "Berhasil mengedit profile sekolah.");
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
