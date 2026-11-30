<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;

#[Guarded([])]
class SchoolProfile extends Model
{
    protected $appends = ["maps_url"];
    
    protected function mapsUrl(): Attribute
    {
        return Attribute::make(
            get: function () {
                $url = $this->maps_embed_url;

                // mengambil nama tempat
                if (preg_match("/!2s([^!]+)/", $url, $m)) {
                    return "https://www.google.com/maps/search/?api=1&query={$m[1]}";
                }

                // mengambil longitude dan latitude
                if (
                    preg_match("/!2d(-?\d+\.?\d*)!3d(-?\d+\.?\d*)/", $url, $m)
                ) {
                    return "https://www.google.com/maps/search/?api=1&query={$m[2]},{$m[1]}";
                }

                return null;
            },
        );
    }

    protected function casts()
    {
        return [
            "mission" => "array",
            "social_links" => "array",
        ];
    }
}
