<?php

namespace Database\Factories;

use App\Models\Gallery;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Gallery>
 */
class GalleryFactory extends Factory
{
    protected $model = Gallery::class;

    public function definition(): array
    {
        return [
            'uploaded_by' => User::query()->inRandomOrder()->first()?->id,
            'caption' => fake('id_ID')->sentence(5),
            'image_path' => '/sistem/default-thumbnail.png',
            'category' => fake()->randomElement(['ekstrakurikuler', 'event', 'akademik', 'keagamaan', 'lainnya']),
            'taken_at' => fake()->dateTimeBetween('-1 year', 'now'),
            'is_published' => true,
        ];
    }
}
