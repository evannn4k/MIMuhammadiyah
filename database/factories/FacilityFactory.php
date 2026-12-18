<?php

namespace Database\Factories;

use App\Models\Facility;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Facility>
 */
class FacilityFactory extends Factory
{
    protected $model = Facility::class;

    public function definition(): array
    {
        return [
            'name' => fake()->randomElement([
                'Ruang Kelas 1', 'Ruang Kelas 2', 'Ruang Kelas 3', 'Ruang Kelas 4', 'Ruang Kelas 5', 'Ruang Kelas 6',
                'Perpustakaan Madrasah', 'Mushola Al-Ikhlas', 'Laboratorium Komputer', 'Lapangan Olahraga Utama',
                'UKS Madrasah', 'Ruang Guru & Kepala Madrasah', 'Kantin Sehat', 'Gedung Serbaguna',
            ]).' '.fake()->unique()->numerify('##'),
            'description' => fake('id_ID')->paragraph(),
            'image_path' => '/sistem/default-thumbnail.png',
            'capacity' => fake()->randomElement(['30 Siswa', '40 Siswa', '100 Orang', '15 Orang']),
            'condition' => fake()->randomElement(['baik', 'cukup', 'perlu_perbaikan']),
            'is_active' => true,
        ];
    }
}
