"use client";

import { useForm } from "@inertiajs/react";
import { ComponentProps, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogDescription,
} from "@/components/ui/dialog";
import { FormFieldWrapper } from "@/components/form-field-wrapper";
import FormField from "@/components/form-field";
import type { useModalType } from "@/types/modal";
import type { Staff } from "@/types/staff";
import { create, update } from "@/routes/dashboard/staff";
import { ImageIcon, Save } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Spinner } from "@/components/ui/spinner";
import { Card, CardContent } from "@/components/ui/card";

type FieldConfig = ComponentProps<typeof FormField>;

type TeacherFormData = {
    name: string;
    nip_nuptk: string;
    type: "leadership" | "teacher" | "staff";
    position: string;
    education: string;
    is_active: boolean;
    image_path: File | null;
    bio: string;
};

interface StaffFormModalProps {
    modal: useModalType;
}

export default function StaffFormModal({ modal }: StaffFormModalProps) {
    const { isOpen, closeModal } = modal;
    const isEdit = isOpen("edit");
    const isOpenModal: boolean = isOpen("edit") || isOpen("create");
    const data = (modal.data ?? null) as Staff | null;

    const [previewUrl, setPreviewUrl] = useState<string | null>(
        data?.image_path ?? null,
    );

    const {
        data: form,
        setData,
        post,
        put,
        processing,
        errors,
        reset,
        clearErrors,
    } = useForm<TeacherFormData>({
        name: data?.name ?? "",
        nip_nuptk: data?.nip_nuptk ?? "",
        type: data?.type ?? "teacher",
        position: data?.position ?? "",
        education: data?.education ?? "",
        is_active: data?.is_active ?? true,
        image_path: null,
        bio: data?.bio ?? "",
    });

    useEffect(() => {
        if (data) {
            setData({
                name: data.name ?? "",
                nip_nuptk: data.nip_nuptk ?? "",
                type: data.type ?? "teacher",
                position: data.position ?? "",
                education: data.education ?? "",
                is_active: data.is_active ?? true,
                image_path: null,
                bio: data.bio ?? "",
            });
            setPreviewUrl(data.image_url ?? null);
        } else {
            reset();
            setPreviewUrl(null);
        }
    }, [isOpenModal]);

    const handleImageChange = (file: File | null) => {
        if (!file) {
            return;
        }

        if (previewUrl && previewUrl.startsWith("blob:")) {
            URL.revokeObjectURL(previewUrl);
        }
        setPreviewUrl(URL.createObjectURL(file));
        setData("image_path", file);
    };

    const handleClose = () => {
        if (previewUrl && previewUrl.startsWith("blob:")) {
            URL.revokeObjectURL(previewUrl);
            setPreviewUrl(null);
        }
        closeModal();
    };
    
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const action = isEdit && data ? update.url(data.id) : create.url();

        const options = {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                clearErrors();
                handleClose();
            },
        };

        if (isEdit) {
            put(action, options);
        } else {
            post(action, options);
        }
    };

    const fields: FieldConfig[] = [
        {
            name: "name",
            label: "Nama Lengkap (Gelar) *",
            required: true,
            placeholder: "Dr. Hj. Siti Rohmah, M.Pd.",
        },
        {
            name: "nip_nuptk",
            label: "NIP / NUPTK",
            placeholder: "197104181997022001",
        },
        {
            name: "type",
            label: "Tipe Staff *",
            type: "select",
            required: true,
            options: [
                { label: "Leadership (Pimpinan)", value: "leadership" },
                { label: "Teacher (Tenaga Pendidik)", value: "teacher" },
                { label: "Staff (Tenaga Kependidikan)", value: "staff" },
            ],
            placeholder: "Pilih tipe staff",
        },
        {
            name: "position",
            label: "Jabatan / Posisi *",
            required: true,
            placeholder: "Kepala Sekolah / Guru Matematika",
        },
        {
            name: "education",
            label: "Pendidikan Terakhir",
            placeholder: "S3 Manajemen Pendidikan",
        },
        {
            name: "is_active",
            type: "switch",
            label: "Tampilkan di Portal Publik",
        },
        {
            name: "bio",
            type: "textarea",
            label: "Biografi",
            placeholder:
                "Seorang guru maematika yang dikenal ramah dan inspiratif",
            className: "sm:col-span-2",
        },
    ];

    return (
        <Dialog
            key={data?.id ?? "create"}
            open={isOpenModal}
            onOpenChange={handleClose}
        >
            <DialogContent className="max-h-[95vh] overflow-y-auto sm:max-w-4xl">
                <DialogHeader>
                    <DialogTitle>
                        {isEdit
                            ? "Edit Data Pendidik / Staf"
                            : "Tambah Pendidik / Staf Baru"}
                    </DialogTitle>
                    <DialogDescription>
                        {isEdit
                            ? "Perbarui data guru dan staf di bawah ini."
                            : "Lengkapi formulir untuk menambahkan guru/staf baru."}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={submit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                        {/* Left Column: Fields looped (2/3 = 8/12) */}
                        <div className="space-y-4 lg:col-span-8">
                            <FormFieldWrapper cols={2}>
                                {fields.map((field) => (
                                    <FormField
                                        key={field.name}
                                        {...field}
                                        value={
                                            form[
                                                field.name as keyof typeof form
                                            ] as any
                                        }
                                        onChange={(val) =>
                                            setData(field.name as any, val)
                                        }
                                        onCheckedChange={(checked) =>
                                            setData(field.name as any, checked)
                                        }
                                        error={(errors as any)[field.name]}
                                    />
                                ))}
                            </FormFieldWrapper>
                        </div>

                        {/* Right Column: Image Preview & Upload (1/3 = 4/12) */}
                        <div className="space-y-4 lg:col-span-4">
                            <FormFieldWrapper cols={1}>
                                <div className="relative w-full overflow-hidden rounded-lg border border-border bg-muted shadow-sm">
                                    <AspectRatio ratio={1 / 1}>
                                        {previewUrl ? (
                                            <img
                                                src={previewUrl}
                                                alt={data?.name}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full flex-col items-center justify-center gap-1 text-muted-foreground">
                                                <ImageIcon className="size-8" />
                                                <span className="text-xs">
                                                    Belum ada foto
                                                </span>
                                            </div>
                                        )}
                                    </AspectRatio>
                                </div>
                                <FormField
                                    name="image_path"
                                    type="file"
                                    label="Foto Profil"
                                    onChange={(val) =>
                                        handleImageChange(val as File | null)
                                    }
                                    error={errors.image_path}
                                    description="Format: JPG, JPEG, PNG, WebP. Maks: 5MB."
                                />
                            </FormFieldWrapper>
                        </div>
                    </div>

                    <DialogFooter className="pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleClose}
                        >
                            Batal
                        </Button>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="gap-2"
                        >
                            {processing ? (
                                <Spinner />
                            ) : (
                                <Save className="size-4" />
                            )}
                            {processing
                                ? "Menyimpan..."
                                : isEdit
                                  ? "Simpan Perubahan"
                                  : "Tambah Staff"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
