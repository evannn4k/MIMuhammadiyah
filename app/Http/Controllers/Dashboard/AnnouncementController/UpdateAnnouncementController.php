<?php

namespace App\Http\Controllers\Dashboard\AnnouncementController;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\AnnouncementRequest\UpdateAnnouncementRequest;
use App\Models\Announcement;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class UpdateAnnouncementController extends Controller
{
    public function __invoke(UpdateAnnouncementRequest $request, Announcement $announcement)
    {
        $credentials = $request->validated();

        try {
            $announcement->update($credentials);

            return redirect()
                ->route('dashboard.announcement.index')
                ->with('success', 'Berhasil mengedit pengumuman.');
        } catch (\Exception $e) {
            Log::error('Error : ' . $e->getMessage());

            return redirect()
                ->back()
                ->with(
                    'error',
                    'Terjadi kesalahan sistem. Silahkan coba lagi.',
                );
        }
    }
}