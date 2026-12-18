<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Staff extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'nip_nuptk',
        'type',
        'position',
        'education',
        'image_path',
        'bio',
        'is_active',
    ];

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
}
