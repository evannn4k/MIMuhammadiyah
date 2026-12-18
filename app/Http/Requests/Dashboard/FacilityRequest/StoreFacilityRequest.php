<?php

namespace App\Http\Requests\Dashboard\FacilityRequest;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreFacilityRequest extends FormRequest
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
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'image_path' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'capacity' => 'nullable|string|max:50',
            'condition' => 'nullable|in:baik,cukup,perlu_perbaikan',
            'is_active' => 'nullable|boolean',
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Nama fasilitas wajib diisi.',
            'name.string' => 'Nama fasilitas harus berupa teks.',
            'name.max' => 'Nama fasilitas tidak boleh lebih dari :max karakter.',

            'description.string' => 'Deskripsi harus berupa teks.',

            'image_path.image' => 'File gambar harus berupa gambar.',
            'image_path.mimes' => 'Format gambar harus berupa jpg, jpeg, png, atau webp.',
            'image_path.max' => 'Ukuran gambar maksimal adalah 5 MB (5120 KB).',

            'capacity.string' => 'Kapasitas harus berupa teks.',
            'capacity.max' => 'Kapasitas tidak boleh lebih dari :max karakter.',

            'condition.in' => 'Kondisi fisik yang dipilih tidak valid. Pilih: baik, cukup, atau perlu_perbaikan.',

            'is_active.boolean' => 'Format status tidak valid.',
        ];
    }
}
