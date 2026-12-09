<?php

namespace App\Http\Requests\Dashboard\StaffRequest;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateStaffRequest extends FormRequest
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
            'name' => 'sometimes|required|string|max:100',
            'nip_nuptk' => 'sometimes|required|string|max:30',
            'type' => 'sometimes|required|in:leadership,teacher,staff',
            'position' => 'sometimes|required|string|max:100',
            'education' => 'sometimes|nullable|string|max:100',
            'image_path' => 'sometimes|nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'bio' => 'sometimes|nullable|string',
            'is_active' => 'sometimes|nullable|boolean',
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Nama wajib diisi.',
            'name.string' => 'Nama harus berupa teks.',
            'name.max' => 'Nama tidak boleh lebih dari :max karakter.',

            'nip_nuptk.required' => 'NIP/NUPTK wajib diisi.',
            'nip_nuptk.string' => 'NIP/NUPTK harus berupa teks.',
            'nip_nuptk.max' => 'NIP/NUPTK tidak boleh lebih dari :max karakter.',

            'type.required' => 'Tipe staff wajib dipilih.',
            'type.in' => 'Tipe staff yang dipilih tidak valid. Pilih: leadership, teacher, staff.',

            'position.required' => 'Jabatan wajib diisi.',
            'position.string' => 'Jabatan harus berupa teks.',
            'position.max' => 'Jabatan tidak boleh lebih dari :max karakter.',

            'education.string' => 'Pendidikan harus berupa teks.',
            'education.max' => 'Pendidikan tidak boleh lebih dari :max karakter.',

            'image_path.image' => 'File foto harus berupa gambar.',
            'image_path.mimes' => 'Format foto harus berupa jpg, jpeg, png, atau webp.',
            'image_path.max' => 'Ukuran foto maksimal adalah 5 MB (5120 KB).',

            'bio.string' => 'Bio harus berupa teks.',
            'bio.max' => 'Bio tidak boleh lebih dari :max karakter.',

            'is_active.boolean' => 'Format status tidak valid.',
        ];
    }
}
