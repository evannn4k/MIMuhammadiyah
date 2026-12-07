import { Head, router } from "@inertiajs/react";
import { useForm } from "@inertiajs/react";
import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { dashboard } from "@/routes";
import dashboardRoutes from "@/routes/dashboard";
import FormField from "@/components/form-field";
import { FormFieldWrapper } from "@/components/form-field-wrapper";
import {
    ArrowLeft,
    CheckCircle2,
    Clock,
    Archive,
    Save,
    FileText,
    CalendarClock,
    Calendar,
    ImageIcon,
    Camera,
    TagIcon,
    Edit,
    Trash2,
} from "lucide-react";
import { useState } from "react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Info } from "lucide-react";
import { RichEditor } from "@/components/rich-editor";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Post, PostCategory } from "@/types/post";
import { update, deleteMethod } from "@/routes/dashboard/post";
import { useModal } from "@/hooks/use-modal";
import { DeleteAlert } from "@/components/delete-alert";

interface PostShowProps {
    data: Post;
}

export default function PostShow({ data }: PostShowProps) {
    const [previewImage, setPreviewImage] = useState<string | null>(null);

    const initialValues: Post = {
        title: data.title ?? "",
        excerpt: data.excerpt ?? "",
        content: data.content ?? "",
        image_path: "",
        category: data.category ?? null,
        published_at: data.published_at ?? null,
        is_pinned: data.is_pinned ?? false,
        author_id: data.author_id ?? undefined,
        status: data.status ?? "draft",
        created_at: data.created_at ?? "",
        updated_at: data.updated_at ?? "",
    };

    const {
        data: post,
        setData,
        put,
        processing,
        errors,
        clearErrors,
    } = useForm<Post>(initialValues);

    const modal = useModal();

    const handleDelete = (item: Record<string, any>) => {
        router.delete(deleteMethod.url(item.slug), {
            preserveScroll: true,
            preserveState: true,
        });
    };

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

    const handleStatusChange = (status: "draft" | "published" | "archived") => {
        setData("status", status);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!data.slug) return;

        const actionUrl = update.url(data.slug);

        put(actionUrl, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                clearErrors();
            },
        });
    };

    const statusLabel =
        post.status === "published"
            ? "Terbit"
            : post.status === "draft"
              ? "Draft"
              : "Diarsipkan";

    return (
        <>
            <Head title={`${post.title} - Detail Berita`} />
            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6 pb-24">
                <form onSubmit={submit}>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex flex-col gap-1">
                            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                                Detail & Edit Publikasi Berita
                            </h1>
                            <p className="text-sm text-muted-foreground">
                                Kelola rincian konten artikel, metadata SEO,
                                kategori, gambar sampul, serta status publikasi
                                portal.
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-end gap-2">
                            <Button type="button" variant="outline" asChild>
                                <Link href={dashboardRoutes.post.index().url}>
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Kembali
                                </Link>
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                                className="gap-2"
                            >
                                {processing ? (
                                    <Save className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                    <Save className="mr-2 h-4 w-4" />
                                )}
                                {processing ? "Menyimpan..." : "Simpan"}
                            </Button>
                        </div>
                    </div>

                    <Separator className="my-6" />

                    {/* Main Content Workspace */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        {/* LEFT COLUMN: Editorial Content (8 Cols) */}
                        <div className="lg:col-span-8 flex flex-col gap-6">
                            {/* Card 1: Primary Article Meta */}
                            <Card className="bg-muted/50">
                                <CardHeader>
                                    <CardTitle className="text-base flex items-center gap-2">
                                        <Edit className="h-5 w-5 text-primary" />
                                        Informasi Pokok Berita
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <FormFieldWrapper>
                                        <FormField
                                            name="title"
                                            type="text"
                                            label="Judul Artikel Berita"
                                            value={post.title}
                                            onChange={(v) =>
                                                setData(
                                                    "title",
                                                    String(v ?? ""),
                                                )
                                            }
                                            placeholder="Ketik judul berita yang menarik dan informatif..."
                                            required={true}
                                            error={errors.title}
                                        />
                                    </FormFieldWrapper>

                                    <FormField
                                        name="excerpt"
                                        type="textarea"
                                        label="Ringkasan Singkat (Excerpt)"
                                        value={post.excerpt ?? ""}
                                        onChange={(v) =>
                                            setData("excerpt", String(v ?? ""))
                                        }
                                        placeholder="Tulis ringkasan maksimal dua kalimat..."
                                        error={errors.excerpt}
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        Cuplikan ini akan menjadi lead paragraph
                                        di aplikasi mobile dan kartu beranda
                                        portal utama.
                                    </p>
                                </CardContent>
                            </Card>

                            {/* Card 2: WYSIWYG Content Editor */}
                            <Card className="bg-muted/50">
                                <CardHeader>
                                    <CardTitle className="text-base flex items-center gap-2">
                                        <FileText className="h-5 w-5 text-primary" />
                                        Badan Konten Artikel
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <RichEditor
                                        name="content"
                                        label="Isi Artikel Lengkap"
                                        value={post.content ?? ""}
                                        onChange={(v) =>
                                            setData("content", String(v ?? ""))
                                        }
                                        placeholder="Tulis konten artikel berita di sini..."
                                        required={true}
                                    />
                                </CardContent>
                            </Card>
                        </div>

                        {/* RIGHT COLUMN: Publishing Workflow, Featured Image, Taxonomy */}
                        <aside className="lg:col-span-4 flex flex-col gap-6">
                            {/* Card Panel: Publishing Workflow & Schedule */}
                            <Card className="bg-muted/50">
                                <CardHeader>
                                    <CardTitle className="text-base flex items-center gap-2">
                                        <CalendarClock className="h-5 w-5 text-primary" />
                                        Status & Publikasi
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="p-3.5 rounded-xl border bg-card flex items-center justify-between gap-4">
                                        <div className="flex flex-col gap-0.5">
                                            <Label
                                                htmlFor="post-publish-toggle"
                                                className="text-sm font-semibold text-foreground cursor-pointer"
                                            >
                                                Tayang di Web Publik
                                            </Label>
                                            <span className="text-xs text-muted-foreground">
                                                Dapat diakses seluruh pengunjung
                                            </span>
                                        </div>
                                        <Switch
                                            id="post-publish-toggle"
                                            checked={
                                                post.status === "published"
                                            }
                                            onCheckedChange={(checked) =>
                                                setData(
                                                    "status",
                                                    checked
                                                        ? "published"
                                                        : "draft",
                                                )
                                            }
                                        />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <span className="font-semibold text-sm">
                                            Siklus Hidup Konten
                                        </span>
                                        <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-muted/50">
                                            <Button
                                                variant={
                                                    post.status === "published"
                                                        ? "default"
                                                        : "ghost"
                                                }
                                                size="sm"
                                                className="flex flex-col h-auto py-2 gap-1"
                                                type="button"
                                                onClick={() =>
                                                    handleStatusChange(
                                                        "published",
                                                    )
                                                }
                                            >
                                                <CheckCircle2 className="h-4 w-4" />
                                                <span className="text-xs font-semibold">
                                                    Terbit
                                                </span>
                                            </Button>
                                            <Button
                                                variant={
                                                    post.status === "draft"
                                                        ? "default"
                                                        : "ghost"
                                                }
                                                size="sm"
                                                className="flex flex-col h-auto py-2 gap-1"
                                                type="button"
                                                onClick={() =>
                                                    handleStatusChange("draft")
                                                }
                                            >
                                                <Clock className="h-4 w-4" />
                                                <span className="text-xs font-semibold">
                                                    Draft
                                                </span>
                                            </Button>
                                            <Button
                                                variant={
                                                    post.status === "archived"
                                                        ? "default"
                                                        : "ghost"
                                                }
                                                size="sm"
                                                className="flex flex-col h-auto py-2 gap-1"
                                                type="button"
                                                onClick={() =>
                                                    handleStatusChange(
                                                        "archived",
                                                    )
                                                }
                                            >
                                                <Archive className="h-4 w-4" />
                                                <span className="text-xs font-semibold">
                                                    Arsip
                                                </span>
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <span className="font-semibold text-sm">
                                            Jadwal Tanggal Publikasi
                                        </span>
                                        <FormField
                                            name="published_at"
                                            type="date"
                                            label=""
                                            value={
                                                post.published_at
                                                    ? new Date(
                                                          post.published_at,
                                                      )
                                                          .toISOString()
                                                          .split("T")[0]
                                                    : ""
                                            }
                                            onChange={(v) =>
                                                setData(
                                                    "published_at",
                                                    String(v ?? ""),
                                                )
                                            }
                                            className="border-0 bg-transparent p-0 h-auto focus-visible:ring-0 shadow-none text-sm font-medium"
                                        />
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Card Panel: Featured Image Cover */}
                            <Card className="bg-muted/50">
                                <CardHeader>
                                    <CardTitle className="text-base flex items-center gap-2">
                                        <ImageIcon className="h-5 w-5 text-primary" />
                                        Gambar Sampul Utama
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <Card className="p-2">
                                        <CardContent className="p-0">
                                            <AspectRatio ratio={16 / 9}>
                                                {previewImage ||
                                                data.image_url ? (
                                                    <img
                                                        src={
                                                            previewImage ??
                                                            (data.image_url as string)
                                                        }
                                                        alt={post.title}
                                                        className="h-full w-full object-cover rounded-lg"
                                                    />
                                                ) : (
                                                    <div className="flex h-full flex-col items-center justify-center gap-2 text-slate-400 dark:text-slate-500">
                                                        <ImageIcon className="size-8" />
                                                        <span className="text-sm">
                                                            Belum ada gambar
                                                            sampul
                                                        </span>
                                                    </div>
                                                )}
                                            </AspectRatio>
                                        </CardContent>
                                    </Card>

                                    <FormField
                                        name="image_path"
                                        label="Ganti Gambar Sampul"
                                        type="file"
                                        className="sm:col-span-2"
                                        onChange={(val) =>
                                            handleImageChange(
                                                val as File | null,
                                            )
                                        }
                                        error={errors.image_path}
                                    />

                                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-muted/50 text-xs text-muted-foreground">
                                        <Info className="h-4 w-4 text-primary shrink-0" />
                                        <span>
                                            Rekomendasi rasio 16:9 (1200x630px),
                                            format JPG/WEBP maks 2MB.
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Card Panel: Taxonomy & Placement */}
                            <Card className="bg-muted/50">
                                <CardHeader>
                                    <CardTitle className="text-base flex items-center gap-2">
                                        <TagIcon className="h-5 w-5 text-primary" />
                                        Taksonomi & Posisi
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex flex-col gap-2">
                                        <FormField
                                            name="category"
                                            type="select"
                                            label="Kategori"
                                            placeholder="Pilih kategori"
                                            value={post.category ?? ""}
                                            onChange={(v) =>
                                                setData(
                                                    "category",
                                                    v as PostCategory,
                                                )
                                            }
                                            options={[
                                                {
                                                    label: "Akademik",
                                                    value: "akademik",
                                                },
                                                {
                                                    label: "Kesiswaan",
                                                    value: "kesiswaan",
                                                },
                                                {
                                                    label: "Kegiatan",
                                                    value: "kegiatan",
                                                },
                                                {
                                                    label: "Pengumuman",
                                                    value: "pengumuman",
                                                },
                                                {
                                                    label: "Prestasi",
                                                    value: "prestasi",
                                                },
                                                {
                                                    label: "Keagamaan",
                                                    value: "keagamaan",
                                                },
                                                {
                                                    label: "Umum",
                                                    value: "umum",
                                                },
                                            ]}
                                            error={errors.category}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between pt-3 border-t">
                                        <div className="flex flex-col pr-2">
                                            <span className="text-sm font-semibold text-foreground">
                                                Sematkan sebagai Berita Utama
                                            </span>
                                            <span className="text-xs text-muted-foreground">
                                                Tampil di urutan teratas list
                                                artikel
                                            </span>
                                        </div>
                                        <Switch
                                            checked={post.is_pinned ?? false}
                                            onCheckedChange={(checked) =>
                                                setData("is_pinned", checked)
                                            }
                                        />
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Card Panel: Delete Post */}
                            <Card className="bg-destructive/5 border-destructive/20">
                                <CardHeader>
                                    <CardTitle className="text-base flex items-center gap-2 text-destructive">
                                        <Trash2 className="h-5 w-5" />
                                        Hapus Berita
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <p className="text-xs text-muted-foreground">
                                        Tindakan ini akan menghapus artikel
                                        berita secara permanen dari sistem.
                                        Pastikan Anda benar-benar ingin
                                        menghapusnya.
                                    </p>
                                    <Button
                                        type="button"
                                        variant="destructive"
                                        className="w-full gap-2"
                                        onClick={() =>
                                            modal.openDelete({
                                                slug: data.slug,
                                            })
                                        }
                                    >
                                        <Trash2 className="h-4 w-4" />
                                        Hapus Berita Ini
                                    </Button>
                                </CardContent>
                            </Card>
                        </aside>
                    </div>
                </form>
            </div>
            <DeleteAlert
                modal={modal}
                title="Hapus Berita"
                description={`Anda yakin ingin menghapus berita "${post.title}"? Tindakan ini tidak dapat dibatalkan.`}
                handleDelete={handleDelete}
            />
        </>
    );
}

PostShow.layout = {
    breadcrumbs: [
        {
            title: "Dashboard",
            href: dashboard().url,
        },
        {
            title: "Manajemen Berita & Informasi",
            href: dashboardRoutes.post.index().url,
        },
        {
            title: "Detail Berita",
        },
    ],
};
