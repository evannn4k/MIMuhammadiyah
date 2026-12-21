<?php

namespace App\Http\Controllers\Dashboard\AnnouncementController;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\AnnouncementRequest\CreateAnnouncementRequest;
use App\Models\Announcement;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class CreateAnnouncementController extends Controller
{
    public function __invoke(CreateAnnouncementRequest $request)
    {
        $credentials = $request->validated();
        $credentials['author_id'] = Auth::id();

        try {
            $announcement = Announcement::create($credentials);

            return redirect()
                ->route('dashboard.announcement.index')
                ->with('success', 'Berhasil menambahkan pengumuman baru.');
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