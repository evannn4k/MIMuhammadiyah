<?php

namespace App\Http\Middleware;

use App\Models\SchoolProfile;
use App\Services\FileService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $request->user(),
                'permissions' => $request
                    ->user()
                    ?->getAllPermissions()
                    ->pluck('name'),
                'roles' => $request->user()?->getRoleNames(),
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') ||
                $request->cookie('sidebar_state') === 'true',
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'timestamp' => now()->timestamp,
            ],
            'profile' => function () {
                $profile = $this->getProfile();

                if (! $profile) {
                    return null;
                }

                return [
                    'name' => $profile['name'] ?? '',
                    'logo_url' => $profile['logo_url'] ?? '',
                    'address' => $profile['address'] ?? '',
                    'phone' => $profile['phone'] ?? '',
                    'whatsapp' => $profile['whatsapp'] ?? '',
                    'email' => $profile['email'] ?? '',
                    'social_links' => $profile['social_links'] ?? '',
                ];
            },
        ];
    }

    public function getProfile()
    {
        return Cache::remember('profile', now()->addHours(24), function () {
            $schoolProfile = SchoolProfile::first();

            $fileFields = ['logo', 'headmaster_photo', 'org_structure_image'];

            $fileService = new FileService;

            foreach ($fileFields as $field) {
                $path = $schoolProfile[$field];

                if ($path) {
                    $imageUrl = $fileService->get($path);
                    $schoolProfile[$field.'_url'] = $imageUrl;
                }

                unset($schoolProfile[$field]);
            }

            return $schoolProfile->toArray();
        });
    }
}
