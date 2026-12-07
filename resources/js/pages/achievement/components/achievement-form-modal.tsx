import { useForm } from "@inertiajs/react";
import { useState, useEffect } from "react";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import FormField from "@/components/form-field";
import { FormFieldWrapper } from "@/components/form-field-wrapper";
import type { useModalType } from "@/types/modal";
import type { Achievement } from "@/types/achievement";
import { Image as ImageIcon } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { create, update } from "@/routes/dashboard/achievement";

type FieldConfig = ComponentProps<typeof FormField>;

const categories = [
    { label: "Akademik", value: "akademik" },
    { label: "Non-Akademik", value: "non_akademik" },
    { label: "Olahraga", value: "olahraga" },
    { label: "Seni & Budaya", value: "seni" },
    { label: "Keagamaan", value: "keagamaan" },
];

const levels = [
    { label: "Sekolah", value: "sekolah" },
    { label: "Kecamatan", value: "kecamatan" },
    { label: "Kabupaten / Kota", value: "kabupaten" },
    { label: "Provinsi", value: "provinsi" },
    { label: "Nasional", value: "nasional" },
    { label: "Internasional", value: "internasional" },
];

const recipientTypes = [
    { label: "Siswa (Student)", value: "student" },
    { label: "Guru (Teacher)", value: "teacher" },
    { label: "Sekolah (School)", value: "school" },
];

interface AchievementFormModalProps {
    modal: useModalType;
}

export default function AchievementFormModal({
    modal,
}: AchievementFormModalProps) {
    const { isOpen, closeModal } = modal;
    const isEdit = isOpen("edit");
    const data = (modal.data ?? null) as Achievement | null;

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
    } = useForm({
        title: data?.title ?? "",
        category: data?.category ?? "Akademik",
        level: data?.level ?? "Nasional",
        recipient_type: data?.recipient_type ?? "student",
        recipient_name: data?.recipient_name ?? "",
        rank: data?.rank ?? "",
        organizer: data?.organizer ?? "",
        event_date: data?.event_date ?? "",
        description: data?.description ?? "",
        image_path: data?.image_path ?? "",
        is_published: data?.is_published ?? true,
    });

    useEffect(() => {
        if (data) {
            setData({
                title: data.title ?? "",
                category: data.category ?? "Akademik",
                level: data.level ?? "Nasional",
                recipient_type: data.recipient_type ?? "student",
                recipient_name: data.recipient_name ?? "",
                rank: data?.rank ?? "",
                organizer: data?.organizer ?? "",
                event_date: data?.event_date ?? "",
                description: data?.description ?? "",
                image_path: data?.image_path ?? "",
                is_published: data?.is_published ?? true,
            });
            setPreviewUrl(data.image_path ?? null);
        } else {
            reset();
            setPreviewUrl(null);
        }
    }, [modal.data]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (previewUrl && previewUrl.startsWith("blob:")) {
                URL.revokeObjectURL(previewUrl);
            }
            const newUrl = URL.createObjectURL(file);
            setPreviewUrl(newUrl);
            setData("image_path", file as any);
        }
    };

    const handleClose = () => {
        if (previewUrl && previewUrl.startsWith("blob:")) {
            URL.revokeObjectURL(previewUrl);
            setPreviewUrl(null);
        }
        closeModal();
    };

    const createAction = create.url();
    const updateAction = (id: number) => update.url(id);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const action = isEdit && data ? updateAction(data.id) : createAction;

        const options = {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                handleClose();
            },
        };

        if (isEdit) {
            put(action, options);
        } else {
            post(action, options);
        }

        console.log(form);
    };

    const leftFields: FieldConfig[] = [
        {
            name: "title",
            label: "Judul Prestasi *",
            className: "sm:col-span-6",
            placeholder:
                "Contoh: Juara 1 Olimpiade Matematika Tingkat Nasional",
        },
        {
            name: "recipient_name",
            label: "Nama Penerima *",
            className: "sm:col-span-3",
            placeholder: "Nama siswa / guru / institusi",
        },
        {
            name: "rank",
            label: "Peringkat / Medali *",
            className: "sm:col-span-3",
            placeholder: "Contoh: Juara 1, Medali Emas",
        },
        {
            name: "organizer",
            label: "Penyelenggara / Institusi",
            className: "sm:col-span-6",
            placeholder: "Nama institusi yang memberikan penghargaan",
        },
        {
            name: "description",
            label: "Deskripsi / Keterangan Lengkap",
            type: "textarea",
            className: "sm:col-span-6",
            rows: 3,
            placeholder: "Tuliskan detail kisah atau deskripsi penghargaan...",
        },
        {
            name: "category",
            label: "Kategori *",
            type: "select",
            className: "sm:col-span-2",
            options: categories,
            placeholder: "Pilih kategori",
        },
        {
            name: "level",
            label: "Tingkat Lomba *",
            type: "select",
            className: "sm:col-span-2",
            options: levels,
            placeholder: "Pilih tingkat",
        },
        {
            name: "recipient_type",
            label: "Tipe Penerima *",
            type: "select",
            className: "sm:col-span-2",
            options: recipientTypes,
            placeholder: "Pilih tipe penerima",
        },
    ];

    const rightFields: FieldConfig[] = [
        {
            name: "event_date",
            label: "Tanggal Capaian",
            type: "date",
            placeholder: "YYYY-MM-DD",
        },
        {
            name: "is_published",
            label: "Publikasikan di Website Utama",
            type: "switch",
            className: "pt-2",
        },
    ];

    return (
        <Dialog
            key={data?.id ?? "create"}
            open={isOpen("create") || isOpen("edit")}
            onOpenChange={handleClose}
        >
            <DialogContent className="max-h-[95vh] overflow-y-auto sm:max-w-4xl">
                <DialogHeader>
                    <DialogTitle>
                        {isEdit ? "Edit Data Prestasi" : "Tambah Prestasi Baru"}
                    </DialogTitle>
                    <DialogDescription>
                        {isEdit
                            ? "Perbarui informasi prestasi dan penghargaan."
                            : "Lengkapi formulir untuk menambahkan prestasi baru."}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={submit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                        <div className="space-y-4 lg:col-span-8">
                            <FormFieldWrapper cols={6}>
                                {leftFields.map((field) => (
                                    <FormField
                                        key={field.name}
                                        {...field}
                                        value={
                                            form[
                                                field.name as keyof typeof form
                                            ]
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

                        {/* Right Column - 1/3 (4 cols) - Metadata & Status */}
                        <div className="space-y-4 lg:col-span-4">
                            <FormFieldWrapper cols={1}>
                                <div className="flex flex-col gap-4 sm:items-center">
                                    <div className="relative w-full max-w-xs overflow-hidden rounded-lg border bg-background shadow-sm">
                                        <AspectRatio ratio={4 / 3}>
                                            {previewUrl ? (
                                                <img
                                                    src={previewUrl}
                                                    alt="Pratinjau"
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full flex-col items-center justify-center gap-1 text-muted-foreground">
                                                    <ImageIcon className="size-6" />
                                                    <span className="text-xs">
                                                        Tidak ada foto
                                                    </span>
                                                </div>
                                            )}
                                        </AspectRatio>
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        <Input
                                            type="file"
                                            onChange={handleImageChange}
                                            className="cursor-pointer text-xs"
                                        />
                                        <p className="text-xs text-muted-foreground">
                                            Unggah foto dokumentasi kegiatan
                                            atau penyerahan penghargaan (Format:
                                            JPG, PNG, WebP. Maks: 2MB).
                                        </p>
                                    </div>
                                </div>
                                {rightFields.map((field) => (
                                    <FormField
                                        key={field.name}
                                        {...field}
                                        value={
                                            form[
                                                field.name as keyof typeof form
                                            ]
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
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleClose}
                        >
                            Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing
                                ? "Menyimpan..."
                                : isEdit
                                  ? "Simpan Perubahan"
                                  : "Tambah Prestasi"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
