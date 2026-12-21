<?php

namespace Database\Seeders;

use App\Models\Announcement;
use App\Models\User;
use Illuminate\Database\Seeder;

class AnnouncementSeeder extends Seeder
{
    public function run(): void
    {
        $author = User::query()->first() ?? User::factory()->create();

        Announcement::factory()
            ->count(5)
            ->create([
                'author_id' => $author->id,
            ]);
    }
}
