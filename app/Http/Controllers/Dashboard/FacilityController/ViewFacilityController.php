<?php

namespace App\Http\Controllers\Dashboard\FacilityController;

use App\Models\Facility;
use App\Support\PaginationFormatter;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ViewFacilityController
{
    public function index(Request $request): Response
    {
        $search = $request->input('search');
        $condition = $request->input('condition');
        $status = $request->input('status');
        $perPage = $request->input('per_page') ?? 10;

        $facilities = Facility::select([
            'id',
            'name',
            'description',
            'image_path',
            'capacity',
            'condition',
            'is_active',
            'created_at',
        ])
            ->when(
                $search,
                fn ($query) => $query->where(function ($q) use ($search) {
                    $q->where('name', 'ilike', "%{$search}%")->orWhere(
                        'description',
                        'ilike',
                        "%{$search}%",
                    );
                }),
            )
            ->when(
                $condition && $condition !== 'all',
                fn ($query) => $query->where('condition', $condition),
            )
            ->when(
                $status !== null && $status !== 'all',
                fn ($query) => $query->where(
                    'is_active',
                    $status === 'baik' ||
                        $status === '1' ||
                        $status === 'active',
                ),
            )
            ->orderBy('created_at', 'desc')
            ->paginate($perPage)
            ->withQueryString()
            ->through(fn (Facility $facility) => $facility->append('image_url'));

        $data = PaginationFormatter::format($facilities);

        return Inertia::render('dashboard/facility/page', [
            'data' => $data,
            'filters' => $request->only([
                'search',
                'condition',
                'status',
                'page',
                'per_page',
            ]),
        ]);
    }

    public function show(string $id): Response
    {
        $facility = Facility::select([
            'id',
            'name',
            'description',
            'image_path',
            'capacity',
            'condition',
            'is_active',
        ])
            ->where('id', $id)
            ->firstOrFail();

        return Inertia::render('dashboard/facility/show', [
            'data' => [
                'id' => $facility->id,
                'name' => $facility->name,
                'description' => $facility->description,
                'image_path' => $facility->image_path,
                'capacity' => $facility->capacity,
                'condition' => $facility->condition,
                'is_active' => $facility->is_active,
            ],
        ]);
    }
}
