<?php

namespace App\Http\Controllers\Dashboard\ContactMessageController;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Support\Facades\Log;

class ReadContactMessageController extends Controller
{
    public function __invoke(ContactMessage $contact_message)
    {
        try {
            if ($contact_message->status === 'new') {
                $contact_message->update([
                    'status' => 'read',
                    'read_at' => now(),
                ]);
            }

            return redirect()
                ->back()
                ->with('success', 'Pesan ditandai telah dibaca.');
        } catch (\Exception $e) {
            Log::error('Error read contact message: ' . $e->getMessage());

            return redirect()
                ->back()
                ->with(
                    'error',
                    'Terjadi kesalahan sistem. Silahkan coba lagi.',
                );
        }
    }
}
