<?php

namespace App\Http\Controllers\Dashboard\ContactMessageController;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Support\Facades\Log;

class DeleteContactMessageController extends Controller
{
    public function __invoke(ContactMessage $contact_message)
    {
        try {
            $contact_message->delete();

            return redirect()
                ->route('dashboard.contact-message.index')
                ->with('success', 'Berhasil menghapus data pesan kontak.');
        } catch (\Exception $e) {
            Log::error('Error delete contact message: ' . $e->getMessage());

            return redirect()
                ->route('dashboard.contact-message.index')
                ->with(
                    'error',
                    'Terjadi kesalahan sistem. Silahkan coba lagi.',
                );
        }
    }
}
