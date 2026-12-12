<?php

namespace App\Models;

use App\Services\FileService;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;

#[Guarded([])]
class Post extends Model
{
    public function author()
    {
        return $this->belongsTo(User::class, "author_id");
    }

    protected function imageUrl(): Attribute
    {
        return Attribute::make(
            get: fn(): ?string => $this->image_path
                ? FileService::get($this->image_path)
                : null,
        );
    }

    protected function casts(): array
    {
        return [
            "published_at" => "date:d-m-Y",
        ];
    }
}
