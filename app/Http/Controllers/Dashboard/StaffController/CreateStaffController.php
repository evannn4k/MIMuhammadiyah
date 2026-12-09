<?php

namespace App\Http\Controllers\Dashboard\StaffController;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\StaffRequest\CreateStaffRequest;
use App\Models\Staff;
use App\Services\FileService;
use Illuminate\Support\Facades\Log;

class CreateStaffController extends Controller
{
    public function __construct(protected FileService $fileService) {}

    public function __invoke(CreateStaffRequest $request)
    {
        $credentials = $request->validated();
        dd($credentials);
        try {
            if ($request->hasFile('image_path')) {
                ['file_path' => $pathName] = $this->fileService->save(
                    'staff',
                    $credentials['image_path'],
                );

                $credentials['image_path'] = $pathName;
            } else {
                unset($credentials['image_path']);
            }

            Staff::create($credentials);

            return redirect()
                ->back()
                ->with('success', 'Berhasil menambahkan data guru & staf.');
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
