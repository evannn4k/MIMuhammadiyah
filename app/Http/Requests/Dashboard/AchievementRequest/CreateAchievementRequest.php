<?php

namespace App\Http\Requests\Dashboard\AchievementRequest;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class CreateAchievementRequest extends FormRequest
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
            "title" => "required|string|max:255",
            "category" =>
                "required|in:akademik,non_akademik,olahraga,seni,keagamaan",
            "level" =>
                "required|in:sekolah,kecamatan,kabupaten,provinsi,nasional,internasional",
            "rank" => "nullable|string|max:50",
            "recipient_type" => "required|in:student,teacher,school",
            "recipient_name" => "required|string|max:150",
            "organizer" => "nullable|string|max:150",
            "event_date" => "nullable|date",
            "description" => "nullable|string",
            "image_path" => "nullable|image|mimes:jpg,jpeg,png,webp|max:5120",
            "is_published" => "sometimes|boolean",
        ];
    }

    public function messages(): array
    {
        return [
            "title.required" => "Judul prestasi wajib diisi.",
            "title.string" => "Judul prestasi harus berupa teks.",
            "title.max" => "Judul prestasi maksimal 255 karakter.",

            "category.required" => "Kategori prestasi wajib dipilih.",
            "category.in" => "Kategori prestasi yang dipilih tidak valid.",

            "level.required" => "Tingkat prestasi wajib dipilih.",
            "level.in" => "Tingkat prestasi yang dipilih tidak valid.",

            "rank.string" => "Peringkat atau medali harus berupa teks.",
            "rank.max" => "Peringkat atau medali maksimal 50 karakter.",

            "recipient_type.required" =>
                "Tipe penerima prestasi wajib dipilih.",
            "recipient_type.in" =>
                "Tipe penerima prestasi yang dipilih tidak valid.",

            "recipient_name.required" => "Nama penerima prestasi wajib diisi.",
            "recipient_name.string" =>
                "Nama penerima prestasi harus berupa teks.",
            "recipient_name.max" =>
                "Nama penerima prestasi maksimal 150 karakter.",

            "organizer.string" => "Nama penyelenggara harus berupa teks.",
            "organizer.max" => "Nama penyelenggara maksimal 150 karakter.",

            "event_date.date" =>
                "Tanggal kegiatan harus menggunakan format tanggal yang valid.",

            "description.string" => "Deskripsi prestasi harus berupa teks.",

            "image_path.image" => "File yang diunggah harus berupa gambar.",
            "image_path.mimes" =>
                "Format gambar harus JPG, JPEG, PNG, atau WEBP.",
            "image_path.max" => "Ukuran gambar maksimal 5 MB.",

            "is_published.boolean" =>
                "Status publikasi harus berupa nilai boolean.",
        ];
    }
}
