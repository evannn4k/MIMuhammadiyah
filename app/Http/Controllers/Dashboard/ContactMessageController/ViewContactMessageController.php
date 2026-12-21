<?php

namespace App\Http\Controllers\Dashboard\ContactMessageController;

use App\Models\ContactMessage;
use App\Support\PaginationFormatter;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ViewContactMessageController
{
    public function index(Request $request): Response
    {
        $search = $request->input('search');
        $status = $request->input('status');

        $messages = ContactMessage::query()
            ->when(
                $search,
                fn ($query) => $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('subject', 'like', "%{$search}%")
                        ->orWhere('message', 'like', "%{$search}%");
                }),
            )
            ->when($status, fn ($query) => $query->where('status', $status))
            ->orderBy('created_at', 'desc')
            ->paginate(10)
            ->withQueryString();

        $formatted = PaginationFormatter::format($messages);

        $summary = [
            'total_messages' => ContactMessage::count(),
            'new_count' => ContactMessage::where('status', 'new')->count(),
            'read_count' => ContactMessage::where('status', 'read')->count(),
        ];

        return Inertia::render('dashboard/contact-message/page', [
            'data' => $formatted,
            'summary' => $summary,
            'filters' => $request->only([
                'search',
                'status',
                'page',
                'per_page',
            ]),
        ]);
    }

    public function show(string $contact_message): Response
    {
        $message = ContactMessage::findOrFail($contact_message);

        return Inertia::render('dashboard/contact-message/show', [
            'message' => $message,
        ]);
    }
}
