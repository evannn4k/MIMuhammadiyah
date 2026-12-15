<?php

use App\Models\Post;
use App\Models\SchoolProfile;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    SchoolProfile::create(['name' => 'MI Muhammadiyah Gempolsewu']);
});

test('guests can visit the post list page', function () {
    $this->get(route('post.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('guest/post/page')
            ->has('data.data')
            ->has('data.meta')
            ->has('filters')
        );
});

test('only published and past posts are listed', function () {
    $author = User::factory()->create();

    $published = Post::create([
        'author_id' => $author->id,
        'title' => 'Berita Terbit',
        'slug' => 'berita-terbit',
        'status' => 'published',
        'published_at' => now()->subDay(),
    ]);

    Post::create([
        'author_id' => $author->id,
        'title' => 'Berita Draft',
        'slug' => 'berita-draft',
        'status' => 'draft',
        'published_at' => now()->subDay(),
    ]);

    Post::create([
        'author_id' => $author->id,
        'title' => 'Berita Terjadwal',
        'slug' => 'berita-terjadwal',
        'status' => 'published',
        'published_at' => now()->addDay(),
    ]);

    $this->get(route('post.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('guest/post/page')
            ->has('data.data', 1)
            ->where('data.data.0.title', $published->title)
            ->where('data.meta.total', 1)
        );
});

test('posts can be filtered by category', function () {
    $author = User::factory()->create();

    Post::create([
        'author_id' => $author->id,
        'title' => 'Prestasi Siswa',
        'slug' => 'prestasi-siswa',
        'category' => 'prestasi',
        'status' => 'published',
        'published_at' => now()->subDay(),
    ]);

    Post::create([
        'author_id' => $author->id,
        'title' => 'Kegiatan Sekolah',
        'slug' => 'kegiatan-sekolah',
        'category' => 'kegiatan',
        'status' => 'published',
        'published_at' => now()->subDay(),
    ]);

    $this->get(route('post.index', ['category' => 'prestasi']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('data.data', 1)
            ->where('data.data.0.title', 'Prestasi Siswa')
        );
});
