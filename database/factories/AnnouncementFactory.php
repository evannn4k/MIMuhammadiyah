<?php

namespace Database\Factories;

use App\Models\Announcement;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Carbon;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Announcement>
 */
class AnnouncementFactory extends Factory
{
    protected $model = Announcement::class;

    public function definition(): array
    {
        $startDate = Carbon::instance(
            $this->faker->dateTimeBetween("-1 month", "+2 weeks"),
        );
        $endDate = (clone $startDate)->addDays(
            $this->faker->numberBetween(3, 30),
        );

        return [
            "author_id" => User::factory(),
            "title" => $this->faker->sentence(6),
            "content" => $this->faker->paragraphs(3, true),
            "start_date" => $startDate->toDateString(),
            "end_date" => $endDate->toDateString(),
        ];
    }
}
