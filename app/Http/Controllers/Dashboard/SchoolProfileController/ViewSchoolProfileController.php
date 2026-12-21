<?php

namespace App\Http\Controllers\Dashboard\SchoolProfileController;

use App\Models\SchoolProfile;
use App\Services\FileService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ViewSchoolProfileController
{
    public function __construct(protected FileService $fileService) {}

    public function index(Request $request): Response
    {
        $schoolProfile = SchoolProfile::first()->toArray();

        $fileFields = ['logo', 'headmaster_photo'];

        foreach ($fileFields as $field) {
            $path = $schoolProfile[$field];

            if ($path) {
                $imageUrl = $this->fileService->get($path);
                $schoolProfile[$field.'_link'] = $imageUrl;
            }

            unset($schoolProfile[$field]);
        }

        return Inertia::render('dashboard/school-profile/page', [
            'data' => $schoolProfile,
        ]);
    }
}
