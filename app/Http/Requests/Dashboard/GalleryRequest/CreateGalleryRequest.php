<?php

namespace App\Http\Requests\Dashboard\GalleryRequest;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class CreateGalleryRequest extends FormRequest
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
            "caption" => "required|string|max:255",
            "image_path" => "required|image|mimes:jpg,jpeg,png,webp|max:5120",
            "category" =>
                "required|in:ekstrakurikuler,event,akademik,keagamaan,lainnya",
            "taken_at" => "nullable|date",
            "is_published" => "sometimes|boolean",
        ];
    }

    public function messages(): array
    {
        return [
            "caption.required" => "Judul wajib diisi.",
            "caption.string" => "Judul harus berupa teks.",
            "caption.max" => "Judul tidak boleh lebih dari :max karakter.",

            "image_path.required" => "Foto galeri wajib diunggah.",
            "image_path.image" => "File foto harus berupa gambar.",
            "image_path.mimes" =>
                "Format foto harus berupa jpg, jpeg, png, atau webp.",
            "image_path.max" => "Ukuran foto maksimal adalah 5 MB (5120 KB).",

            "category.required" => "Kategori wajib dipilih.",
            "category.in" =>
                "Kategori yang dipilih tidak valid. Pilihan yang tersedia: ekstrakurikuler, event, akademik, keagamaan, atau lainnya.",

            "taken_at.date" => "Format tanggal pengambilan foto tidak valid.",

            "is_published.boolean" => "Format status publikasi tidak valid.",
        ];
    }
}
