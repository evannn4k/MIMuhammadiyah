<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\ContactMessageRequest\ContactMessageStoreRequest;
use App\Models\ContactMessage;
use Illuminate\Support\Facades\Log;

class CreateContactMessageController extends Controller
{
    public function __invoke(ContactMessageStoreRequest $request)
    {
        $credentials = $request->validated();

        try {
            $credentials["status"] = "new";

            ContactMessage::create($credentials);

            return redirect()
                ->back()
                ->with(
                    "success",
                    "Pesan Anda telah terkirim. Terima kasih telah menghubungi kami.",
                );
        } catch (\Exception $e) {
            Log::error("Error create contact message: " . $e->getMessage());

            return redirect()
                ->back()
                ->with(
                    "error",
                    "Terjadi kesalahan sistem. Silahkan coba lagi nanti.",
                );
        }
    }
}
