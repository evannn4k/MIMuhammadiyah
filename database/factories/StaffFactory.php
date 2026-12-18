<?php

namespace Database\Factories;

use App\Models\Staff;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Staff>
 */
class StaffFactory extends Factory
{
    protected $model = Staff::class;

    public function definition(): array
    {
        $type = fake()->randomElement(['leadership', 'teacher', 'staff']);
        $position = match ($type) {
            'leadership' => fake()->randomElement(['Kepala Madrasah', 'Wakil Kepala Madrasah', 'Kepala Tata Usaha']),
            'teacher' => fake()->randomElement(['Guru Kelas 1', 'Guru Kelas 2', 'Guru Kelas 3', 'Guru Kelas 4', 'Guru Kelas 5', 'Guru Kelas 6', 'Guru PAI', 'Guru Bahasa Arab', 'Guru PJOK']),
            'staff' => fake()->randomElement(['Staff Administrasi', 'Pustakawan', 'Petugas Keamanan', 'Petugas Kebersihan']),
        };

        return [
            'name' => fake('id_ID')->name(),
            'nip_nuptk' => fake()->numerify('19################'),
            'type' => $type,
            'position' => $position,
            'education' => fake()->randomElement(['S1 PAI', 'S1 PGMI', 'S2 Manajemen Pendidikan', 'S1 Keguruan']),
            'image_path' => '/sistem/default-thumbnail.png',
            'bio' => fake('id_ID')->paragraph(),
            'is_active' => true,
        ];
    }
}
