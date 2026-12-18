<?php

namespace Database\Factories;

use App\Models\Post;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Post>
 */
class PostFactory extends Factory
{
    protected $model = Post::class;

    public function definition(): array
    {
        $title = fake('id_ID')->sentence(4);

        return [
            'author_id' => User::query()->inRandomOrder()->first()?->id ?? User::factory(),
            'category' => fake()->randomElement(['akademik', 'kesiswaan', 'kegiatan', 'pengumuman', 'prestasi', 'keagamaan', 'umum']),
            'title' => $title,
            'excerpt' => fake('id_ID')->paragraph(),
            'slug' => Str::slug($title).'-'.Str::random(5),
            'content' => '<p>'.implode('</p><p>', fake('id_ID')->paragraphs(3)).'</p>',
            'image_path' => '/sistem/default-thumbnail.png',
            'status' => 'published',
            'published_at' => now()->subDays(rand(1, 30)),
            'is_pinned' => fake()->boolean(10),
            'views_count' => fake()->numberBetween(10, 500),
        ];
    }
}
