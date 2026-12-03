<?php

namespace App\Http\Requests\Dashboard\AchievementRequest;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateAchievementRequest extends FormRequest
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
            'title' => 'required|string|max:255',
            'category' => 'required|in:akademik,non_akademik,olahraga, seni,keagamaan',
            'level' => 'required|in:sekolah,kecamatan,kabupaten,provinsi,nasional, internasional',
            'rank' => 'nullable|string|max:50',
            'recipient_type' => 'required|in:student,teacher,school',
            'recipient_name' => 'required|string|max:150',
            'organizer' => 'nullable|string|max:150',
            'event_date' => 'nullable|date',
            'description' => 'nullable|string',
            'iamge_path' => 'nullable|string|max:255',
            'is_published' => 'sometimes|boolean',
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Judul prestasi wajib diisi.',
            'title.string' => 'Judul prestasi harus berupa teks.',
            'title.max' => 'Judul prestasi tidak boleh lebih dari :max karakter.',

            'category.required' => 'Kategori prestasi wajib dipilih.',
            'category.in' =>
                'Kategori prestasi tidak valid. Pilihan yang tersedia: akademik, non-akademik, olahraga, seni, atau keagamaan.',

            'level.required' => 'Tingkat lomba prestasi wajib dipilih.',
            'level.in' =>
                'Tingkat lomba prestasi tidak valid. Pilihan yang tersedia: sekolah, kecamatan, kabupaten, provinsi, nasional, atau internasional.',

            'rank.nullable' => 'Peringkat/Medali tidak wajib diisi.',
            'rank.string' => 'Peringkat/Medali harus berupa teks.',
            'rank.max' => 'Peringkat/Medali tidak boleh lebih dari :max karakter.',

            'recipient_type.required' => 'Tipe penerima prestasi wajib dipilih.',
            'recipient_type.in' => 'Tipe penerima prestasi tidak valid. Harus student, teacher, atau school.',

            'recipient_name.required' => 'Nama penerima prestasi wajib diisi.',
            'recipient_name.string' => 'Nama penerima prestasi harus berupa teks.',
            'recipient_name.max' => 'Nama penerima prestasi tidak boleh lebih dari :max karakter.',

            'organizer.nullable' => 'Penyelenggara tidak wajib diisi.',
            'organizer.string' => 'Penyelenggara harus berupa teks.',
            'organizer.max' => 'Nama penyelenggara tidak boleh lebih dari :max karakter.',

            'event_date.nullable' => 'Tanggal kegiatan tidak wajib diisi.',
            'event_date.date' => 'Format tanggal kegiatan tidak valid.',

            'description.nullable' => 'Deskripsi tidak wajib diisi.',
            'description.string' => 'Deskripsi harus berupa teks.',

            'iamge_path.nullable' => 'URL foto tidak wajib diisi.',
            'iamge_path.string' => 'URL foto harus berupa teks.',
            'iamge_path.max' => 'URL foto tidak boleh lebih dari :max karakter.',

            'is_published.sometimes' => 'Status publikasi tidak wajib diisi.',
            'is_published.boolean' => 'Status publikasi tidak valid.',
        ];
    }
}