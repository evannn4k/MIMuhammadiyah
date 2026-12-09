"use client";

import { useForm } from "@inertiajs/react";
import { useState, useEffect, type ComponentProps } from "react";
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
import type { Facility } from "@/types/facility";
import { Upload } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Spinner } from "@/components/ui/spinner";
import { create, update as updateFacility } from "@/routes/dashboard/facility";

type FieldConfig = ComponentProps<typeof FormField>;

interface FacilityFormModalProps {
    modal: useModalType;
}

export default function FacilityFormModal({ modal }: FacilityFormModalProps) {
    const { isOpen, closeModal } = modal;
    const isEdit = isOpen("edit");
    const data = (modal.data ?? null) as Facility | null;

    const [previewUrl, setPreviewUrl] = useState<string | null>(
        data?.image_path ? `/storage/${data.image_path}` : null,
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
    } = useForm<{
        name: string;
        description: string | null;
        image_path: File | null;
        capacity: string | null;
        condition: string | null;
        is_active: boolean;
    }>({
        name: data?.name ?? "",
        description: data?.description ?? null,
        image_path: null,
        capacity: data?.capacity ?? "",
        condition: data?.condition ?? "baik",
        is_active: data?.is_active ?? true,
    });

    useEffect(() => {
        if (data) {
            setData({
                name: data.name ?? "",
                description: data.description ?? null,
                image_path: null,
                capacity: data.capacity ?? "",
                condition: data.condition ?? "baik",
                is_active: data.is_active ?? true,
            });
            if (data.image_path) {
                setPreviewUrl(`/storage/${data.image_path}`);
            }
        } else {
            reset();
            setPreviewUrl(null);
        }
    }, [data, isOpen("create") || isOpen("edit")]);

    const handleImageChange = (file: File | null) => {
        if (!file) {
            return;
        }
        if (previewUrl && previewUrl.startsWith("blob:")) {
            URL.revokeObjectURL(previewUrl);
        }
        const newUrl = URL.createObjectURL(file);
        setPreviewUrl(newUrl);
        setData("image_path", file);
    };

    const handleClose = () => {
        if (previewUrl && previewUrl.startsWith("blob:")) {
            URL.revokeObjectURL(previewUrl);
        }
        closeModal();
    };

    const createAction = create.url();
    const updateAction = (id: number) => updateFacility.url(id);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const action = isEdit && data ? updateAction(data.id) : createAction;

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
            label: "Nama Fasilitas",
            required: true,
            placeholder: "Laboratorium Komputer & AI",
        },
        {
            name: "capacity",
            label: "Kapasitas",
            type: "text",
            placeholder: "40",
            required: false,
        },
        {
            name: "condition",
            label: "Kondisi Fisik",
            type: "select",
            required: false,
            options: [
                { label: "Baik", value: "baik" },
                { label: "Cukup", value: "cukup" },
                { label: "Perlu Perbaikan", value: "perlu_perbaikan" },
            ],
            placeholder: "Pilih kondisi",
        },
        {
            name: "is_active",
            type: "switch",
            label: "Aktif",
        },
        {
            name: "description",
            label: "Deskripsi & Spesifikasi",
            type: "textarea",
            placeholder: "Deskripsi lengkap fasilitas...",
            required: false,
            className: "sm:col-span-2",
        },
    ];

    return (
        <Dialog
            key={data?.id ?? "create"}
            open={isOpen("create") || isOpen("edit")}
            onOpenChange={handleClose}
        >
            <DialogContent className="max-h-[95vh] overflow-y-auto sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>
                        {isEdit
                            ? "Edit Data Fasilitas"
                            : "Tambah Fasilitas Baru"}
                    </DialogTitle>
                    <DialogDescription>
                        {isEdit
                            ? "Perbarui data sarana dan prasarana di bawah ini."
                            : "Lengkapi data sarana dan prasarana baru di bawah ini."}
                    </DialogDescription>
                </DialogHeader>

                <form
                    onSubmit={submit}
                    id="facility-form"
                    className="space-y-6"
                >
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
                                    <AspectRatio ratio={4 / 3}>
                                        {previewUrl ? (
                                            <img
                                                src={previewUrl}
                                                alt="Preview"
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full flex-col items-center justify-center gap-1 text-muted-foreground">
                                                <Upload className="size-8" />
                                                <span className="text-xs">
                                                    Belum ada gambar
                                                </span>
                                            </div>
                                        )}
                                    </AspectRatio>
                                </div>
                                <FormField
                                    name="image_path"
                                    type="file"
                                    label="Gambar Fasilitas"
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
                            ) : isEdit ? (
                                "Simpan"
                            ) : (
                                "Tambah"
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
