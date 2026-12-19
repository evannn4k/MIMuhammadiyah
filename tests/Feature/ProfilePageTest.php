<?php

use App\Models\Facility;
use App\Models\SchoolProfile;
use App\Models\Staff;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    SchoolProfile::create(['name' => 'MI Muhammadiyah Gempolsewu']);
});

test('guests can visit the profile page', function () {
    $this->get(route('profile'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('guest/profile/page')
            ->has('staffs')
            ->has('staffPagination')
            ->has('facilities')
            ->has('facilityPagination')
            ->has('filters')
        );
});

test('facilities are paginated by facility page', function () {
    Facility::factory()->count(9)->create();

    $this->get(route('profile'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('facilities', 8)
            ->where('facilityPagination.current_page', 1)
            ->where('facilityPagination.last_page', 2)
        );

    $this->get(route('profile', ['facility_page' => 2]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('facilities', 1)
            ->where('facilityPagination.current_page', 2)
            ->where('facilityPagination.next_page_url', null)
        );
});

test('facilities can be filtered by condition', function () {
    Facility::factory()->create(['name' => 'Mushola', 'condition' => 'baik']);
    Facility::factory()->create(['name' => 'Gudang', 'condition' => 'perlu_perbaikan']);

    $this->get(route('profile', ['condition' => 'baik']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('facilities', 1)
            ->where('facilities.0.name', 'Mushola')
            ->where('filters.condition', 'baik')
        );
});

test('staff and facility pagination use separate page parameters', function () {
    Staff::factory()->count(9)->create();
    Facility::factory()->count(9)->create();

    $this->get(route('profile', ['staff_page' => 2, 'facility_page' => 2]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('staffs', 1)
            ->has('facilities', 1)
            ->where('staffPagination.current_page', 2)
            ->where('facilityPagination.current_page', 2)
        );
});

test('removed guest staff and facility pages are not found', function () {
    $this->get('/guru-staff')->assertNotFound();
    $this->get('/fasilitas')->assertNotFound();
});
