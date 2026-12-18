<?php

namespace App\Models;

use App\Services\FileService;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Guarded([])]
class Achievement extends Model
{
    use HasFactory;

    public function scopePublished(Builder $query): void
    {
        $query->where('is_published', true);
    }

    protected function year(): Attribute
    {
        return Attribute::make(
            get: fn (): ?int => $this->event_date ? (int) date('Y', strtotime($this->event_date)) : null,
        );
    }

    protected function imageUrl(): Attribute
    {
        return Attribute::make(
            get: fn (): ?string => $this->image_path
                ? FileService::get($this->image_path)
                : null,
        );
    }
}
