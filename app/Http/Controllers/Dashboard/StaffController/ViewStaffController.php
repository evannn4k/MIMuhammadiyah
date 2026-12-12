<?php

namespace App\Http\Controllers\Dashboard\StaffController;

use App\Models\Staff;
use App\Support\PaginationFormatter;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ViewStaffController
{
    public function index(Request $request): Response
    {
        $search = $request->input('search');
        $type = $request->input('type');
        $status = $request->input('status');
        $perPage = $request->input('per_page') ?? 10;

        $staff = Staff::select([
            'id',
            'name',
            'nip_nuptk',
            'type',
            'position',
            'education',
            'image_path',
            'bio',
            'is_active',
            'created_at',
        ])
            ->when(
                $search,
                fn ($query) => $query->where(function ($q) use ($search) {
                    $q->where('name', 'ilike', "%{$search}%")
                        ->orWhere('nip_nuptk', 'ilike', "%{$search}%")
                        ->orWhere('position', 'ilike', "%{$search}%")
                        ->orWhere('education', 'ilike', "%{$search}%");
                }),
            )
            ->when($type, fn ($query) => $query->where('type', $type))
            ->when(
                $status,
                fn ($query) => $query->where('is_active', $status === 'active'),
            )
            ->orderBy('created_at', 'desc')
            ->paginate($perPage)
            ->withQueryString()
            ->through(fn (Staff $staff) => $staff->append('image_url'));

        $data = PaginationFormatter::format($staff);

        return Inertia::render('dashboard/staff/page', [
            'data' => $data,
            'filters' => $request->only([
                'search',
                'type',
                'status',
                'sort',
                'direction',
                'page',
                'per_page',
            ]),
        ]);
    }

    public function show(string $id): Response
    {
        $staff = Staff::select([
            'id',
            'name',
            'nip_nuptk',
            'type',
            'position',
            'education',
            'image_path',
            'bio',
            'is_active',
        ])
            ->where('id', $id)
            ->firstOrFail();

        return Inertia::render('dashboard/staff/show', [
            'data' => [
                'id' => $staff->id,
                'name' => $staff->name,
                'nip_nuptk' => $staff->nip_nuptk,
                'type' => $staff->type,
                'position' => $staff->position,
                'education' => $staff->education,
                'image_path' => $staff->image_path,
                'bio' => $staff->bio,
                'is_active' => $staff->is_active,
            ],
        ]);
    }
}
