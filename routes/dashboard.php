<?php

use App\Http\Controllers\Dashboard\AchievementController\CreateAchievementController;
use App\Http\Controllers\Dashboard\AchievementController\DeleteAchievementController;
use App\Http\Controllers\Dashboard\AchievementController\TogglePublicationAchievementController;
use App\Http\Controllers\Dashboard\AchievementController\UpdateAchievementController;
use App\Http\Controllers\Dashboard\AchievementController\ViewAchievementController;
use App\Http\Controllers\Dashboard\AnnouncementController\CreateAnnouncementController;
use App\Http\Controllers\Dashboard\AnnouncementController\DeleteAnnouncementController;
use App\Http\Controllers\Dashboard\AnnouncementController\UpdateAnnouncementController;
use App\Http\Controllers\Dashboard\AnnouncementController\ViewAnnouncementController;
use App\Http\Controllers\Dashboard\ContactMessageController\DeleteContactMessageController;
use App\Http\Controllers\Dashboard\ContactMessageController\ReadContactMessageController;
use App\Http\Controllers\Dashboard\ContactMessageController\ViewContactMessageController;
use App\Http\Controllers\Dashboard\FacilityController\CreateFacilityController;
use App\Http\Controllers\Dashboard\FacilityController\DeleteFacilityController;
use App\Http\Controllers\Dashboard\FacilityController\UpdateFacilityController;
use App\Http\Controllers\Dashboard\FacilityController\ViewFacilityController;
use App\Http\Controllers\Dashboard\GalleryController\CreateGalleryController;
use App\Http\Controllers\Dashboard\GalleryController\DeleteGalleryController;
use App\Http\Controllers\Dashboard\GalleryController\UpdateGalleryController;
use App\Http\Controllers\Dashboard\GalleryController\ViewGalleryController;
use App\Http\Controllers\Dashboard\PostController\CreatePostController;
use App\Http\Controllers\Dashboard\PostController\DeletePostController;
use App\Http\Controllers\Dashboard\PostController\UpdatePostController;
use App\Http\Controllers\Dashboard\PostController\ViewPostController;
use App\Http\Controllers\Dashboard\RoleController\CreateRoleController;
use App\Http\Controllers\Dashboard\RoleController\DeleteRoleController;
use App\Http\Controllers\Dashboard\RoleController\SyncPermissionRoleController;
use App\Http\Controllers\Dashboard\RoleController\UpdateRoleController;
use App\Http\Controllers\Dashboard\RoleController\ViewRoleController;
use App\Http\Controllers\Dashboard\SchoolProfileController\UpdateSchoolProfileController;
use App\Http\Controllers\Dashboard\SchoolProfileController\ViewSchoolProfileController;
use App\Http\Controllers\Dashboard\SliderController\CreateSliderController;
use App\Http\Controllers\Dashboard\SliderController\DeleteSliderController;
use App\Http\Controllers\Dashboard\SliderController\TogglePublicationSliderController;
use App\Http\Controllers\Dashboard\SliderController\UpdateSliderController;
use App\Http\Controllers\Dashboard\SliderController\ViewSliderController;
use App\Http\Controllers\Dashboard\SocialLinkController\ViewSocialLinkController;
use App\Http\Controllers\Dashboard\StaffController\CreateStaffController;
use App\Http\Controllers\Dashboard\StaffController\DeleteStaffController;
use App\Http\Controllers\Dashboard\StaffController\UpdateStaffController;
use App\Http\Controllers\Dashboard\StaffController\ViewStaffController;
use App\Http\Controllers\Dashboard\UserController\CreateUserController;
use App\Http\Controllers\Dashboard\UserController\DeleteUserController;
use App\Http\Controllers\Dashboard\UserController\UpdateUserController;
use App\Http\Controllers\Dashboard\UserController\ViewUserController;
use Illuminate\Support\Facades\Route;

// TODO(backend): auth middleware
Route::middleware(['auth', 'verified'])->group(function () {
    // User
    Route::prefix('user')
        ->name('user.')
        ->group(function () {
            Route::get('', [ViewUserController::class, 'index'])
                ->middleware('permission:user.view')
                ->name('index');
            Route::post('', CreateUserController::class)
                ->middleware('permission:user.create')
                ->name('create');

            Route::get('{user}', [ViewUserController::class, 'show'])
                ->middleware('permission:user.view')
                ->name('show');
            Route::put('{user}', UpdateUserController::class)
                ->middleware('permission:user.edit')
                ->name('update');
            Route::delete('{user}', DeleteUserController::class)
                ->middleware('permission:user.delete')
                ->name('delete');
        });

    // Role
    Route::prefix('role')
        ->name('role.')
        ->middleware(['permission:role.manage'])
        ->group(function () {
            Route::get('', [ViewRoleController::class, 'index'])->name('index');
            Route::get('{role}', [ViewRoleController::class, 'show'])->name(
                'show',
            );
            Route::post('/', CreateRoleController::class)->name('create');

            Route::put('{role}', UpdateRoleController::class)->name('update');
            Route::delete('{role}', DeleteRoleController::class)->name(
                'delete',
            );
            Route::put(
                '/sync/permission/{role}',
                SyncPermissionRoleController::class,
            )->name('sync');
        });

    // Post (News/Berita)
    Route::prefix('berita')
        ->name('post.')
        ->group(function () {
            Route::get('', [ViewPostController::class, 'index'])
                ->middleware('permission:post.view')
                ->name('index');
            Route::get('{slug}', [ViewPostController::class, 'show'])
                ->middleware('permission:post.view')
                ->name('show');

            Route::post('', CreatePostController::class)
                ->middleware('permission:post.create')
                ->name('create');
            Route::put('{slug}', UpdatePostController::class)
                ->middleware('permission:post.edit')
                ->name('update');
            Route::delete('{slug}', DeletePostController::class)
                ->middleware('permission:post.delete')
                ->name('delete');
        });

    // Announcement (Pengumuman)
    Route::prefix('pengumuman')
        ->name('announcement.')
        ->group(function () {
            Route::get('', [ViewAnnouncementController::class, 'index'])
                ->middleware('permission:announcement.view')
                ->name('index');
            Route::post('', CreateAnnouncementController::class)
                ->middleware('permission:announcement.create')
                ->name('store');
            Route::put('{announcement}', UpdateAnnouncementController::class)
                ->middleware('permission:announcement.edit')
                ->name('update');
            Route::delete('{announcement}', DeleteAnnouncementController::class)
                ->middleware('permission:announcement.delete')
                ->name('delete');
        });

    // Achievement (Prestasi)
    Route::prefix('prestasi')
        ->name('achievement.')
        ->group(function () {
            Route::get('', [ViewAchievementController::class, 'index'])
                ->middleware('permission:achievement.view')
                ->name('index');
            Route::get('{achievement}', [ViewAchievementController::class, 'show'])
                ->middleware('permission:achievement.view')
                ->name('show');

            Route::post('', CreateAchievementController::class)
                ->middleware('permission:achievement.create')
                ->name('create');
            Route::put('{achievement}', UpdateAchievementController::class)
                ->middleware('permission:achievement.edit')
                ->name('update');
            Route::patch('{achievement}', TogglePublicationAchievementController::class)
                ->middleware('permission:achievement.publication')
                ->name('publication');
            Route::delete('{achievement}', DeleteAchievementController::class)
                ->middleware('permission:achievement.delete')
                ->name('delete');
        });

    // Gallery (Galeri)
    Route::prefix('galeri')
        ->name('gallery.')
        ->group(function () {
            Route::get('', [ViewGalleryController::class, 'index'])
                ->middleware('permission:gallery.view')
                ->name('index');
            Route::post('', CreateGalleryController::class)
                ->middleware('permission:gallery.create')
                ->name('create');
            Route::put('{gallery}', UpdateGalleryController::class)
                ->middleware('permission:gallery.edit')
                ->name('update');
            Route::delete('{gallery}', DeleteGalleryController::class)
                ->middleware('permission:gallery.delete')
                ->name('delete');
        });

    // Staff (Guru & Staff)
    Route::prefix('guru-staff')
        ->name('staff.')
        ->group(function () {
            Route::get('', [ViewStaffController::class, 'index'])
                ->middleware('permission:staff.view')
                ->name('index');
            Route::post('', CreateStaffController::class)
                ->middleware('permission:staff.create')
                ->name('create');
            Route::put('{staff}', UpdateStaffController::class)
                ->middleware('permission:staff.edit')
                ->name('update');
            Route::delete('{staff}', DeleteStaffController::class)
                ->middleware('permission:staff.delete')
                ->name('delete');
        });

    // Facility (Fasilitas)
    Route::prefix('fasilitas')
        ->name('facility.')
        ->group(function () {
            Route::get('', [ViewFacilityController::class, 'index'])
                ->middleware('permission:facility.view')
                ->name('index');
            Route::post('', CreateFacilityController::class)
                ->middleware('permission:facility.create')
                ->name('create');
            Route::put('{facility}', UpdateFacilityController::class)
                ->middleware('permission:facility.edit')
                ->name('update');
            Route::delete('{facility}', DeleteFacilityController::class)
                ->middleware('permission:facility.delete')
                ->name('delete');
        });

    // Slider
    Route::prefix('slider')
        ->name('slider.')
        ->group(function () {
            Route::get('', [ViewSliderController::class, 'index'])
                ->middleware('permission:slider.view')
                ->name('index');
            Route::get('{slider}', [ViewSliderController::class, 'show'])
                ->middleware('permission:slider.view')
                ->name('show');

            Route::post('', CreateSliderController::class)
                ->middleware('permission:slider.create')
                ->name('create');
            Route::patch('{slider}', TogglePublicationSliderController::class)
                ->middleware('permission:slider.publication')
                ->name('publication');
            Route::put('{slider}', UpdateSliderController::class)
                ->middleware('permission:slider.edit')
                ->name('update');
            Route::delete('{slider}', DeleteSliderController::class)
                ->middleware('permission:slider.delete')
                ->name('delete');
        });

    // School Profile (Profil Sekolah)
    Route::prefix('profil-sekolah')
        ->name('school-profile.')
        ->group(function () {
            Route::get('', [ViewSchoolProfileController::class, 'index'])
                ->middleware('permission:school-profile.view')
                ->name('index');
            Route::put('/{schoolProfile}', UpdateSchoolProfileController::class)
                ->middleware('permission:school-profile.edit')
                ->name('update');
        });

    // Contact Message (Pesan)
    Route::prefix('pesan')
        ->name('contact-message.')
        ->group(function () {
            Route::get('', [ViewContactMessageController::class, 'index'])
                ->middleware('permission:contact-message.view')
                ->name('index');
            Route::get('{contact_message}', [ViewContactMessageController::class, 'show'])
                ->middleware('permission:contact-message.view')
                ->name('show');
            Route::delete('{contact_message}', DeleteContactMessageController::class)
                ->middleware('permission:contact-message.delete')
                ->name('delete');
            Route::patch('{contact_message}', ReadContactMessageController::class)
                ->middleware('permission:contact-message.edit')
                ->name('read');
        });

    // Social Link (Media Sosial)
    Route::prefix('media-sosial')
        ->name('social-link.')
        ->group(function () {
            Route::get('', [ViewSocialLinkController::class, 'index'])
                ->middleware('permission:school-profile.view')
                ->name('index');
            Route::get('{social_link}', [ViewSocialLinkController::class, 'show'])
                ->middleware('permission:school-profile.view')
                ->name('show');
        });
});
