<?php

namespace Database\Factories;

use App\Models\Achievement;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Achievement>
 */
class AchievementFactory extends Factory
{
    protected $model = Achievement::class;

    public function definition(): array
    {
        $year = fake()->numberBetween(2023, 2026);

        return [
            'title' => fake()->randomElement([
                'Juara 1 Lomba Tahfidz Al-Qur\'an',
                'Juara 2 Olimpiade Matematika SD/MI',
                'Juara 1 Lomba Pidato Bahasa Arab',
                'Juara 3 Porseni Cabang Atletik',
                'Juara 1 Lomba Kaligrafi Tingkat Kabupaten',
                'Juara Harapan 1 Cerdas Cermat Islami',
            ]),
            'category' => fake()->randomElement(['akademik', 'non_akademik', 'olahraga', 'seni', 'keagamaan']),
            'level' => fake()->randomElement(['sekolah', 'kecamatan', 'kabupaten', 'provinsi', 'nasional']),
            'rank' => fake()->randomElement(['Juara 1', 'Juara 2', 'Juara 3', 'Harapan 1']),
            'recipient_type' => fake()->randomElement(['student', 'teacher', 'school']),
            'recipient_name' => fake('id_ID')->name(),
            'organizer' => 'Kemenag / Dinas Pendidikan Setempat',
            'year' => (string) $year,
            'event_date' => fake()->dateTimeBetween("{$year}-01-01", "{$year}-12-31"),
            'description' => fake('id_ID')->paragraph(),
            'image_path' => '/sistem/default-thumbnail.png',
            'is_published' => true,
        ];
    }
}
