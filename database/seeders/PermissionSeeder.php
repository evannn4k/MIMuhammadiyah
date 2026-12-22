<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $permissions = [
            [
                'name' => 'role.manage',
                'description' => 'Mengelola role dan hak akses pengguna',
            ],
            [
                'name' => 'user.view',
                'description' => 'Melihat daftar dan detail akun pengguna',
            ],
            [
                'name' => 'user.create',
                'description' => 'Membuat akun pengguna baru',
            ],
            [
                'name' => 'user.edit',
                'description' => 'Mengubah informasi dan data akun pengguna',
            ],
            [
                'name' => 'user.delete',
                'description' => 'Menghapus atau menonaktifkan akun pengguna',
            ],
            [
                'name' => 'post.view',
                'description' => 'Melihat daftar dan detail berita',
            ],
            [
                'name' => 'post.create',
                'description' => 'Membuat berita baru',
            ],
            [
                'name' => 'post.edit',
                'description' => 'Mengubah berita',
            ],
            [
                'name' => 'post.delete',
                'description' => 'Menghapus berita',
            ],
            [
                'name' => 'announcement.view',
                'description' => 'Melihat daftar pengumuman',
            ],
            [
                'name' => 'announcement.create',
                'description' => 'Membuat pengumuman baru',
            ],
            [
                'name' => 'announcement.edit',
                'description' => 'Mengubah pengumuman',
            ],
            [
                'name' => 'announcement.delete',
                'description' => 'Menghapus pengumuman',
            ],
            [
                'name' => 'achievement.view',
                'description' => 'Melihat daftar dan detail prestasi',
            ],
            [
                'name' => 'achievement.create',
                'description' => 'Membuat prestasi baru',
            ],
            [
                'name' => 'achievement.edit',
                'description' => 'Mengubah prestasi',
            ],
            [
                'name' => 'achievement.delete',
                'description' => 'Menghapus prestasi',
            ],
            [
                'name' => 'achievement.publication',
                'description' => 'Mengubah status publikasi prestasi',
            ],
            [
                'name' => 'gallery.view',
                'description' => 'Melihat daftar galeri',
            ],
            [
                'name' => 'gallery.create',
                'description' => 'Membuat galeri baru',
            ],
            [
                'name' => 'gallery.edit',
                'description' => 'Mengubah galeri',
            ],
            [
                'name' => 'gallery.delete',
                'description' => 'Menghapus galeri',
            ],
            [
                'name' => 'staff.view',
                'description' => 'Melihat daftar staff',
            ],
            [
                'name' => 'staff.create',
                'description' => 'Menambah staff baru',
            ],
            [
                'name' => 'staff.edit',
                'description' => 'Mengubah data staff',
            ],
            [
                'name' => 'staff.delete',
                'description' => 'Menghapus staff',
            ],
            [
                'name' => 'facility.view',
                'description' => 'Melihat daftar fasilitas',
            ],
            [
                'name' => 'facility.create',
                'description' => 'Membuat fasilitas baru',
            ],
            [
                'name' => 'facility.edit',
                'description' => 'Mengubah fasilitas',
            ],
            [
                'name' => 'facility.delete',
                'description' => 'Menghapus fasilitas',
            ],
            [
                'name' => 'slider.view',
                'description' => 'Melihat daftar dan detail slider',
            ],
            [
                'name' => 'slider.create',
                'description' => 'Membuat slider baru',
            ],
            [
                'name' => 'slider.edit',
                'description' => 'Mengubah slider',
            ],
            [
                'name' => 'slider.delete',
                'description' => 'Menghapus slider',
            ],
            [
                'name' => 'slider.publication',
                'description' => 'Mengubah status publikasi slider',
            ],
            [
                'name' => 'school-profile.view',
                'description' => 'Melihat profil sekolah',
            ],
            [
                'name' => 'school-profile.edit',
                'description' => 'Mengubah profil sekolah',
            ],
            [
                'name' => 'contact-message.view',
                'description' => 'Melihat daftar dan detail pesan',
            ],
            [
                'name' => 'contact-message.edit',
                'description' => 'Mengubah / menandai baca pesan',
            ],
            [
                'name' => 'contact-message.delete',
                'description' => 'Menghapus pesan',
            ],
        ];

        foreach ($permissions as $permission) {
            Permission::updateOrCreate(
                ['name' => $permission['name']],
                ['description' => $permission['description']]
            );
        }
    }
}
