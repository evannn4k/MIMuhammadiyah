<?php

namespace App\Http\Requests\Dashboard\SliderRequest;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class CreateSliderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => 'required|string|max:150',
            'subtitle' => 'nullable|string|max:255',
            'image_path' => 'required|image|mimes:jpg,jpeg,png,webp|max:5120',
            'is_active' => 'sometimes|boolean',
            'starts_at' => 'nullable|date',
            'ends_at' => 'nullable|date|after_or_equal:starts_at',
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Judul slider wajib diisi.',
            'title.string' => 'Judul slider harus berupa teks.',
            'title.max' => 'Judul slider tidak boleh lebih dari :max karakter.',

            'subtitle.string' => 'Subjudul harus berupa teks.',
            'subtitle.max' => 'Subjudul tidak boleh lebih dari :max karakter.',

            'image_path.required' => 'Gambar slider wajib diunggah.',
            'image_path.image' => 'File harus berupa gambar.',
            'image_path.mimes' => 'Format gambar harus berupa jpg, jpeg, png, atau webp.',
            'image_path.max' => 'Ukuran gambar maksimal adalah 5 MB (5120 KB).',

            'is_active.boolean' => 'Status aktif tidak valid.',

            'starts_at.date' => 'Format tanggal mulai tidak valid.',
            'ends_at.date' => 'Format tanggal selesai tidak valid.',
            'ends_at.after_or_equal' => 'Tanggal selesai harus setelah atau sama dengan tanggal mulai.',
        ];
    }
}
