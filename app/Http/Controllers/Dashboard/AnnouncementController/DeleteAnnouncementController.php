<?php

namespace App\Http\Controllers\Dashboard\AnnouncementController;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class DeleteAnnouncementController extends Controller
{
    public function __invoke(Request $request, Announcement $announcement)
    {
        try {
            $announcement->delete();

            return redirect()
                ->route('dashboard.announcement.index')
                ->with('success', 'Berhasil menghapus pengumuman.');
        } catch (\Exception $e) {
            Log::error('Error : ' . $e->getMessage());

            return redirect()
                ->route('dashboard.announcement.index')
                ->with(
                    'error',
                    'Terjadi kesalahan sistem. Silahkan coba lagi.',
                );
        }
    }
}