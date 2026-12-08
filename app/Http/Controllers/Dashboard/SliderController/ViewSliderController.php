<?php

namespace App\Http\Controllers\Dashboard\SliderController;

use App\Models\Slider;
use App\Support\PaginationFormatter;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ViewSliderController
{
    public function index(Request $request): Response
    {
        $search = $request->input("search");
        $isActive = $request->input("is_active");
        $perPage = max(1, min((int) ($request->input("per_page") ?? 10), 100));

        $sliders = Slider::query()
            ->when(
                $search,
                fn($query) => $query
                    ->where("title", "ilike", "%{$search}%")
                    ->orWhere("subtitle", "ilike", "%{$search}%"),
            )
            ->when(
                $isActive !== null && $isActive !== "" && $isActive !== "all",
                function ($query) use ($isActive) {
                    $active = filter_var(
                        $isActive,
                        FILTER_VALIDATE_BOOLEAN,
                        FILTER_NULL_ON_FAILURE,
                    );

                    if ($active !== null) {
                        $query->where("is_active", $active);
                    }
                },
            )
            ->orderBy("created_at", "desc")
            ->paginate($perPage)
            ->withQueryString()
            ->through(fn(Slider $slider) => $slider->append("image_url"));

        $data = PaginationFormatter::format($sliders);

        return Inertia::render("slider/page", [
            "data" => $data,
            "filters" => $request->only([
                "search",
                "is_active",
                "sort",
                "direction",
                "page",
                "per_page",
            ]),
        ]);
    }

    public function show(Slider $slider): Response
    {
        $data = $slider->append("image_url")->toArray();

        return Inertia::render("slider/show", ["data" => $data]);
    }
}
