<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

#[Guarded([])]
class Facility extends Model
{
    use HasFactory;

    protected function imageUrl(): Attribute
    {
        return Attribute::make(
            get: fn () => $this->image_path
                ? (filter_var($this->image_path, FILTER_VALIDATE_URL)
                    ? $this->image_path
                    : Storage::url($this->image_path))
                : null,
        );
    }

    protected $casts = [
        'is_active' => 'boolean',
    ];
}
