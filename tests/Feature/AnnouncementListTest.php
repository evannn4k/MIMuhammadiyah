<?php

use App\Models\Announcement;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

function createAnnouncement(User $author, array $attributes): Announcement
{
    return Announcement::create([
        'author_id' => $author->id,
        'title' => 'Pengumuman',
        'content' => '<p>Isi pengumuman</p>',
        'start_date' => now()->toDateString(),
        'end_date' => now()->toDateString(),
        ...$attributes,
    ]);
}

test('authenticated users can visit the announcement list page', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('dashboard.announcement.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard/announcement/page')
            ->has('data.data', 0)
            ->has('data.meta')
            ->has('filters')
        );
});

test('announcements can be filtered by period and search', function () {
    $author = User::factory()->create();

    createAnnouncement($author, [
        'title' => 'Libur Semester Ganjil',
        'start_date' => now()->subDay()->toDateString(),
        'end_date' => now()->addDay()->toDateString(),
    ]);

    createAnnouncement($author, [
        'title' => 'Pendaftaran Ekstrakurikuler',
        'start_date' => now()->addDay()->toDateString(),
        'end_date' => now()->addDays(3)->toDateString(),
    ]);

    createAnnouncement($author, [
        'title' => 'Rapor Semester Lalu',
        'start_date' => now()->subDays(3)->toDateString(),
        'end_date' => now()->subDay()->toDateString(),
    ]);

    $this->actingAs($author)
        ->get(route('dashboard.announcement.index', ['period' => 'active']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('data.data', 1)
            ->where('data.data.0.title', 'Libur Semester Ganjil')
            ->where('data.data.0.content_excerpt', 'Isi pengumuman')
        );

    $this->actingAs($author)
        ->get(route('dashboard.announcement.index', ['search' => 'Ekstrakurikuler']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('data.data', 1)
            ->where('data.data.0.title', 'Pendaftaran Ekstrakurikuler')
        );
});
