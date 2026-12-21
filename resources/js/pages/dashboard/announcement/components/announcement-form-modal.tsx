import { useForm } from "@inertiajs/react";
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
import { RichEditor } from "@/components/rich-editor";
import type { Announcement } from "@/types/announcement";
import type { useModalType } from "@/types/modal";
import { store, update } from "@/routes/dashboard/announcement";

interface AnnouncementFormModalProps {
    modal: useModalType;
}

export default function AnnouncementFormModal({
    modal,
}: AnnouncementFormModalProps) {
    const { isOpen, closeModal } = modal;
    const isEdit = isOpen("edit");
    const data = (modal.data ?? null) as Announcement | null;

    const { data: form, setData, errors, post, put, processing } = useForm({
        title: data?.title ?? "",
        content: data?.content ?? "",
        start_date: data?.start_date ?? "",
        end_date: data?.end_date ?? "",
    });

    const handleClose = () => {
        closeModal();
    };

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            if (isEdit) {
                await put(update.url(data!.id), {
                    onSuccess: () => {
                        handleClose();
                    },
                });
            } else {
                await post(store.url(), {
                    onSuccess: () => {
                        handleClose();
                    },
                });
            }
        } catch (error) {
            // Errors handled by Inertia useForm
        }
    };

    return (
        <Dialog
            open={isOpen("create") || isOpen("edit")}
            onOpenChange={(open) => {
                if (!open) {
                    handleClose();
                }
            }}
        >
            <DialogContent className="max-h-[95vh] overflow-y-auto sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>
                        {isEdit ? "Edit Pengumuman" : "Tambah Pengumuman"}
                    </DialogTitle>
                    <DialogDescription>
                        {isEdit
                            ? "Perbarui judul, periode, dan isi pengumuman."
                            : "Lengkapi formulir untuk menambahkan pengumuman baru."}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={submit} className="flex flex-col gap-4">
                    <FormFieldWrapper cols={2}>
                        <FormField
                            name="title"
                            label="Judul Pengumuman"
                            required
                            className="sm:col-span-2"
                            value={form.title}
                            onChange={(value) =>
                                setData("title", String(value ?? ""))
                            }
                            placeholder="Contoh: Libur Semester Ganjil 2026/2027"
                            error={errors.title}
                        />
                        <FormField
                            name="start_date"
                            label="Tanggal Mulai"
                            type="date"
                            required
                            value={form.start_date}
                            onChange={(value) =>
                                setData("start_date", String(value ?? ""))
                            }
                            error={errors.start_date}
                        />
                        <FormField
                            name="end_date"
                            label="Tanggal Selesai"
                            type="date"
                            required
                            value={form.end_date}
                            onChange={(value) =>
                                setData("end_date", String(value ?? ""))
                            }
                            error={errors.end_date}
                        />
                    </FormFieldWrapper>

                    <RichEditor
                        name="content"
                        label="Isi Pengumuman"
                        required
                        value={form.content}
                        onChange={(value) =>
                            setData("content", String(value ?? ""))
                        }
                        placeholder="Tulis isi pengumuman di sini..."
                        error={errors.content}
                    />

                    <p className="text-xs text-muted-foreground">
                        Penyimpanan pengumuman belum diaktifkan.
                    </p>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleClose}
                        >
                            Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {isEdit
                                ? "Simpan Perubahan"
                                : "Simpan Pengumuman"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}