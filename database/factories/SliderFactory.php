<?php

namespace Database\Factories;

use App\Models\Slider;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Slider>
 */
class SliderFactory extends Factory
{
    protected $model = Slider::class;

    public function definition(): array
    {
        return [
            'title' => fake('id_ID')->sentence(3),
            'subtitle' => fake('id_ID')->sentence(6),
            'image_path' => '/sistem/default-thumbnail.png',
            'sort_order' => fake()->numberBetween(0, 10),
            'is_active' => fake()->boolean(80),
            'st`arts_at' => now()->subDays(rand(1, 10)),
            'ends_at' => now()->addDays(rand(10, 30)),
        ];
    }
}
