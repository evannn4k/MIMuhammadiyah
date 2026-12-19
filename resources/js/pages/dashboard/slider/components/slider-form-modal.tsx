import { useForm } from "@inertiajs/react";
import { ComponentProps, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { FormFieldWrapper } from "@/components/form-field-wrapper";
import FormField from "@/components/form-field";
import type { useModalType } from "@/types/modal";
import type { Slider } from "@/types/slider";
import { ImageIcon, Save } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Spinner } from "@/components/ui/spinner";
import { create, update } from "@/routes/dashboard/slider";
import { Card, CardContent } from "@/components/ui/card";

type FieldConfig = ComponentProps<typeof FormField>;

interface SliderFormModalProps {
    modal: useModalType;
}

export default function SliderFormModal({ modal }: SliderFormModalProps) {
    const { isOpen, closeModal } = modal;
    const isEdit = isOpen("edit");
    const isOpenModal = isEdit || isOpen("create");
    const data = (modal.data ?? null) as Slider | null;

    const [previewUrl, setPreviewUrl] = useState<string | null>(
        data?.image_url ?? null,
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
    } = useForm({
        title: data?.title ?? "",
        subtitle: data?.subtitle ?? "",
        image_path: null as File | null | string,
        sort_order: data?.sort_order ?? 0,
        is_active: data?.is_active ?? true,
        starts_at: data?.starts_at ?? "",
        ends_at: data?.ends_at ?? "",
    });

    useEffect(() => {
        if (data) {
            setData({
                title: data.title ?? "",
                subtitle: data.subtitle ?? "",
                image_path: null,
                sort_order: data.sort_order ?? 0,
                is_active: data.is_active ?? true,
                starts_at: data.starts_at ?? "",
                ends_at: data?.ends_at ?? "",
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
        const newUrl = URL.createObjectURL(file);
        setPreviewUrl(newUrl);
        setData("image_path", file);
    };

    const handleClose = () => {
        if (previewUrl && previewUrl.startsWith("blob:")) {
            URL.revokeObjectURL(previewUrl);
        }
        reset();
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
            name: "title",
            label: "Judul Banner Utama *",
            className: "sm:col-span-2",
            placeholder: "Contoh: Penerimaan Peserta Didik Baru TA 2025/2026",
        },
        {
            name: "subtitle",
            label: "Teks Penjelas (Subtitle)",
            type: "textarea",
            className: "sm:col-span-2",
            rows: 2,
            placeholder:
                "Tuliskan ringkasan singkat ajakan atau keterangan utama banner...",
        },
        {
            name: "starts_at",
            type: "date",
            label: "Tanggal Mulai Tayang",
            placeholder: "YYYY-MM-DD",
        },
        {
            name: "ends_at",
            type: "date",
            label: "Tanggal Selesai Tayang",
            placeholder: "YYYY-MM-DD",
        },
    ];

    return (
        <Dialog
            key={data?.id ?? "create"}
            open={isOpenModal}
            onOpenChange={handleClose}
        >
            <DialogContent className="max-h-[95vh] overflow-y-auto sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>
                        {isEdit
                            ? "Edit Banner Slider"
                            : "Tambah Banner Slider Baru"}
                    </DialogTitle>
                    <DialogDescription>
                        {isEdit
                            ? "Perbarui informasi banner slider di bawah ini."
                            : "Lengkapi formulir untuk menambahkan banner slider baru."}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={submit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                        {/* Left Column: Fields looped */}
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
                                        error={(errors as any)[field.name]}
                                    />
                                ))}
                            </FormFieldWrapper>
                        </div>

                        {/* Right Column: Image Preview & FormField Upload */}
                        <div className="space-y-4 lg:col-span-4">
                            <FormFieldWrapper cols={1}>
                                <div className="flex flex-col gap-4">
                                    <div className="relative w-full overflow-hidden rounded-lg border border-border bg-muted shadow-sm">
                                        <AspectRatio ratio={16 / 9}>
                                            {previewUrl ? (
                                                <img
                                                    src={previewUrl}
                                                    alt={data?.title}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full flex-col items-center justify-center gap-1 text-muted-foreground">
                                                    <ImageIcon className="size-6" />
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
                                        label="Gambar Banner"
                                        onChange={(val) =>
                                            handleImageChange(
                                                val as File | null,
                                            )
                                        }
                                        error={errors.image_path}
                                        required
                                        description="Format: JPG, JEPG, PNG, WebP. Maks: 5MB."
                                    />
                                </div>
                                <FormField
                                    name="is_active"
                                    type="switch"
                                    label="Aktif"
                                    defaultChecked={Boolean(
                                        data?.is_active ?? false,
                                    )}
                                    onCheckedChange={(checked) =>
                                        setData("is_active", checked)
                                    }
                                    error={errors.is_active}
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
                                  : "Publikasikan"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
