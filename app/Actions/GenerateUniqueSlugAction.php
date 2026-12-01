<?php

namespace App\Actions;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class GenerateUniqueSlugAction
{
    /**
     * @param  class-string<Model>  $modelClass
     */
    public function execute(
        string $source,
        string $modelClass,
        ?int $ignoreId = null,
        string $column = "slug",
    ): string {
        $baseSlug = Str::slug($source) ?: "item";
        $slug = $baseSlug;
        $counter = 1;

        while ($this->slugExists($modelClass, $column, $slug, $ignoreId)) {
            $slug = "{$baseSlug}-{$counter}";
            $counter++;
        }

        return $slug;
    }

    /**
     * @param  class-string<Model>  $modelClass
     */
    private function slugExists(
        string $modelClass,
        string $column,
        string $slug,
        ?int $ignoreId,
    ): bool {
        return $modelClass
            ::query()
            ->where($column, $slug)
            ->when(
                $ignoreId !== null,
                fn($query) => $query->whereKeyNot($ignoreId),
            )
            ->exists();
    }
}
