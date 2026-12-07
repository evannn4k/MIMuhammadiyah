import { useForm } from "@inertiajs/react";
import { useEffect, useState } from "react";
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
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import type { useModalType } from "@/types/modal";
import type {
    GalleryCategory,
    GalleryFormData,
    Gallery,
} from "@/types/gallery";
import { Upload, Image as ImageIcon, Calendar, Save } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { create, update } from "@/routes/dashboard/gallery";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";

interface GalleryFormModalProps {
    modal: useModalType;
}

export default function GalleryFormModal({ modal }: GalleryFormModalProps) {
    const { isOpen, closeModal } = modal;
    const isEdit = isOpen("edit");
    const data = (modal.data ?? null) as Gallery | null;

    const [previewImage, setPreviewImage] = useState<string | null>(null);

    const {
        data: form,
        setData,
        post,
        put,
        processing,
        errors,
        reset,
        clearErrors,
    } = useForm<GalleryFormData>({
        caption: data?.caption ?? "",
        category: data?.category ?? "",
        taken_at: data?.taken_at ?? "",
        is_published: data?.is_published ?? false,
        image_path: null,
    });

    useEffect(() => {
        if (data) {
            setData({
                caption: data.caption ?? "",
                category: data.category ?? "",
                taken_at: data.taken_at ?? "",
                is_published: data.is_published ?? false,
                image_path: null,
            });

            if (data?.image_url) {
                setPreviewImage(data?.image_url);
            }
        } else {
            reset();
            setPreviewImage(null);
        }
    }, [modal.data]);

    const handleImageChange = (file: File | null) => {
        if (!file) {
            return;
        }

        if (previewImage) {
            URL.revokeObjectURL(previewImage);
        }

        setData("image_path", file as any);
        setPreviewImage(URL.createObjectURL(file));
    };

    const handleStatusChange = (value: boolean) => {
        setData("is_published", value);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        const actionUrl = isEdit && data ? update.url(data.id) : create.url();

        const submitFn = isEdit ? put : post;

        submitFn(actionUrl, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                clearErrors();
                closeModal();
            },
        });
    };

    const categories = [
        { label: "Ekstrakurikuler", value: "ekstrakurikuler" },
        { label: "Event", value: "event" },
        { label: "Akademik", value: "akademik" },
        { label: "Keagamaan", value: "keagamaan" },
        { label: "Lainnya", value: "lainnya" },
    ];

    console.log(data);

    return (
        <Dialog
            key={data?.id ?? "create"}
            open={isOpen("create") || isOpen("edit")}
            onOpenChange={closeModal}
        >
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>
                        {isEdit
                            ? "Edit Lampiran Foto"
                            : "Tambah Lampiran Foto Baru"}
                    </DialogTitle>
                    <DialogDescription>
                        {isEdit
                            ? "Perbarui data lampiran foto & dokumentasi di bawah ini."
                            : "Lengkapi data lampiran foto baru di bawah ini."}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={submit}>
                    <FormFieldWrapper>
                        <Card className="p-2">
                            <CardContent className="p-0">
                                <AspectRatio ratio={16 / 9}>
                                    {previewImage ? (
                                        <img
                                            src={previewImage}
                                            alt={data?.caption}
                                            className="h-full w-full object-cover rounded-lg"
                                        />
                                    ) : (
                                        <div className="flex h-full flex-col items-center justify-center gap-2 text-slate-400 dark:text-slate-500">
                                            <ImageIcon className="size-8" />
                                            <span className="text-sm">
                                                Belum ada gambar sampul
                                            </span>
                                        </div>
                                    )}
                                </AspectRatio>
                            </CardContent>
                        </Card>

                        <FormField
                            name="image_path"
                            type="file"
                            label="Gambar Foto"
                            onChange={(val) =>
                                handleImageChange(val as File | null)
                            }
                            error={errors.image_path}
                            description="Unggah gambar JPG/WEBP/MAXIMUN 5MB"
                        />
                    </FormFieldWrapper>

                    <FormFieldWrapper cols={2} className="space-y-4">
                        <FormField
                            name="caption"
                            type="text"
                            label="Keterangan Foto"
                            placeholder="Masukkan keterangan foto..."
                            value={form.caption}
                            onChange={(v) =>
                                setData("caption", String(v ?? ""))
                            }
                            error={errors.caption}
                        />
                        <FormField
                            name="category"
                            type="select"
                            label="Kategori"
                            placeholder="Pilih kategori..."
                            value={form.category}
                            options={categories}
                            onChange={(v) =>
                                setData(
                                    "category",
                                    String(v ?? "") as GalleryCategory,
                                )
                            }
                            error={errors.category}
                        />
                        <FormField
                            name="taken_at"
                            type="date"
                            label="Tanggal Pengambilan"
                            placeholder="Pilih tanggal"
                            value={form.taken_at}
                            onChange={(v) =>
                                setData("taken_at", String(v ?? ""))
                            }
                            error={errors.taken_at}
                        />
                        <FormField
                            name="is_published"
                            type="switch"
                            label="Status Publikasi"
                            description="Tampilkan foto ini di halaman publik"
                            value={form.is_published}
                            onCheckedChange={handleStatusChange}
                            error={errors.is_published}
                        />
                    </FormFieldWrapper>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={closeModal}
                        >
                            Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? <Spinner /> : <Save />}
                            Simpan
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
