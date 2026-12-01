<?php

namespace App\Http\Requests\Dashboard\PostRequest;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdatePostRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            "category" =>
                "nullable|in:akademik,kesiswaan,kegiatan,pengumuman,prestasi,keagamaan,umum",
            "title" => "required|string|max:200",
            "excerpt" => "nullable|string|max:500",
            "content" => "nullable|string",
            "image_path" => "nullable|image|mimes:jpg,jpeg,png,webp|max:5120",
            "status" => "required|in:draft,published,archived",
            "published_at" => "nullable|date",
            "is_pinned" => "boolean",
        ];
    }

    public function messages(): array
    {
        return [
            "author_id.required" => "Penulis wajib dipilih.",
            "author_id.exists" =>
                "Penulis yang dipilih tidak valid atau tidak ditemukan.",

            "category.in" =>
                "Kategori yang dipilih tidak valid. Pilihan yang tersedia: akademik, kesiswaan, kegiatan, pengumuman, prestasi, keagamaan, atau umum.",

            "title.required" => "Judul wajib diisi.",
            "title.string" => "Judul harus berupa teks.",
            "title.max" => "Judul tidak boleh lebih dari :max karakter.",

            "excerpt.string" => "Ringkasan harus berupa teks.",
            "excerpt.max" => "Ringkasan tidak boleh lebih dari :max karakter.",

            "slug.required" => "Slug URL wajib diisi.",
            "slug.string" => "Slug URL harus berupa teks.",
            "slug.max" => "Slug URL tidak boleh lebih dari :max karakter.",
            "slug.alpha_dash" =>
                "Slug URL hanya boleh berisi huruf, angka, tanda hubung (-), dan garis bawah (_).",
            "slug.unique" =>
                "Slug URL ini sudah digunakan, silakan gunakan slug lain.",

            "content.string" => "Konten harus berupa teks.",

            "image_path.image" => "File foto harus berupa gambar.",
            "image_path.mimes" =>
                "Format foto harus berupa jpg, jpeg, png, atau webp.",
            "image_path.max" => "Ukuran foto maksimal adalah 5 MB (5120 KB).",

            "status.required" => "Status publikasi wajib dipilih.",
            "status.in" =>
                "Status yang dipilih tidak valid (harus draft, published, atau archived).",

            "published_at.date" => "Format tanggal publikasi tidak valid.",

            "is_pinned.boolean" => "Format status sematkan (pin) tidak valid.",
        ];
    }
}
