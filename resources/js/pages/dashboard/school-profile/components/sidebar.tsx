import {
    Edit,
    Camera,
    MapPin,
    ExternalLink,
    Download,
    Upload,
    Image as ImageIcon,
    Award,
    Calendar,
    Shield,
    Users,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import FormField from "@/components/form-field";
import type { SchoolProfile } from "@/types/school-profile";
import { Link } from "@inertiajs/react";
import { welcome } from "@/routes";
import { useState } from "react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

interface SidebarProps {
    form: SchoolProfile;
    previewImage: Record<string, string> | null;
    handleImageChange: (name: string, file: File | null) => void;
    setData: (field: any, val: any) => void;
    errors?: Record<string, string>;
}

export default function SchoolProfileSidebar({
    form,
    previewImage,
    handleImageChange,
    setData,
    errors = {},
}: SidebarProps) {
    return (
        <div className="flex flex-col gap-4">
            {/* Logo Section */}
            <Card className="bg-muted/50">
                <CardHeader>
                    <div className="flex items-start gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/20">
                            <ImageIcon className="size-5" />
                        </div>
                        <div>
                            <CardTitle className="text-lg">
                                Logo Sekolah
                            </CardTitle>
                            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                                Logo resmi untuk dokumen & website
                            </p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4 pt-2">
                    <Card className="p-2">
                        <CardContent className="p-0">
                            <AspectRatio ratio={1 / 1}>
                                {previewImage?.logo || form.logo_link ? (
                                    <img
                                        src={
                                            previewImage?.logo ??
                                            (form.logo_link as string)
                                        }
                                        alt={`${form.name} Logo`}
                                        className="h-full w-full object-cover rounded-lg"
                                    />
                                ) : (
                                    <div className="flex h-full flex-col items-center justify-center gap-2 text-slate-400 dark:text-slate-500">
                                        <ImageIcon className="size-8" />
                                        <span className="text-sm">
                                            Belum ada logo
                                        </span>
                                    </div>
                                )}
                            </AspectRatio>
                        </CardContent>
                    </Card>

                    <FormField
                        name="logo"
                        label="Ganti Logo Sekolah"
                        type="file"
                        className="sm:col-span-2"
                        onChange={(val) =>
                            handleImageChange("logo", val as File | null)
                        }
                        error={errors.logo}
                    />
                </CardContent>
            </Card>

            {/* Headmaster Section */}
            <Card className="bg-muted/50">
                <CardHeader>
                    <div className="flex items-start gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/20">
                            <ImageIcon className="size-5" />
                        </div>
                        <div>
                            <CardTitle className="text-lg">
                                Kepala Sekolah
                            </CardTitle>
                            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                                Foto & sambutan kepala madrasah
                            </p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4 pt-2">
                    <Card className="p-2">
                        <CardContent className="p-0">
                            <AspectRatio ratio={3 / 4}>
                                {previewImage?.headmaster_photo ||
                                form.headmaster_photo_link ? (
                                    <img
                                        src={
                                            previewImage?.headmaster_photo ??
                                            (form.headmaster_photo_link as string)
                                        }
                                        alt={
                                            form.headmaster_name ??
                                            "Kepala Sekolah"
                                        }
                                        className="h-full w-full object-cover rounded-lg"
                                    />
                                ) : (
                                    <div className="flex h-full flex-col items-center justify-center gap-2 text-slate-400 dark:text-slate-500">
                                        <ImageIcon className="size-8" />
                                        <span className="text-sm">
                                            Belum ada foto
                                        </span>
                                    </div>
                                )}
                            </AspectRatio>
                        </CardContent>
                    </Card>
                    <FormField
                        name="headmaster_photo"
                        label="Ganti Foto Kepala Sekolah"
                        type="file"
                        className="sm:col-span-2"
                        onChange={(val) =>
                            handleImageChange(
                                "headmaster_photo",
                                val as File | null,
                            )
                        }
                        error={errors.headmaster_photo}
                    />
                </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-muted/50">
                <CardHeader>
                    <div className="flex items-start gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/20">
                            <Download className="size-5" />
                        </div>
                        <div>
                            <CardTitle className="text-lg">
                                Aksi Cepat
                            </CardTitle>
                            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                                Unduh & bagikan profil sekolah
                            </p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-2 pt-2">
                    <Button className="w-full justify-center gap-2">
                        <Download className="size-4" />
                        Unduh Profil (PDF)
                    </Button>
                    <Button
                        variant="outline"
                        className="w-full justify-center gap-2"
                        asChild
                    >
                        <Link href={welcome.url()}>
                            <ExternalLink className="size-4" />
                            Lihat Halaman Publik
                        </Link>
                    </Button>
                    <Button
                        type="submit"
                        variant="outline"
                        className="w-full justify-center gap-2"
                        asChild
                    >
                        <a href={form.maps_url ?? "#"}>
                            <MapPin className="size-4" />
                            Buka di Google Maps
                        </a>
                    </Button>
                </CardContent>
            </Card>

            {/* Stats Summary */}
            <Card className="bg-muted/50">
                <CardHeader>
                    <div className="flex items-start gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/20">
                            <Award className="size-5" />
                        </div>
                        <div>
                            <CardTitle className="text-lg">Ringkasan</CardTitle>
                            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                                Informasi singkat profil
                            </p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-3 pt-2">
                    <dl className="space-y-3 text-sm">
                        <div className="flex justify-between">
                            <dt className="text-slate-500 dark:text-slate-400">
                                NPSN
                            </dt>
                            <dd className="font-medium text-slate-900 dark:text-slate-100">
                                {form.npsn ?? "-"}
                            </dd>
                        </div>
                        <div className="flex justify-between">
                            <dt className="text-slate-500 dark:text-slate-400">
                                Akreditasi
                            </dt>
                            <dd className="font-medium text-slate-900 dark:text-slate-100">
                                {form.accreditation ?? "-"}
                            </dd>
                        </div>
                        <div className="flex justify-between">
                            <dt className="text-slate-500 dark:text-slate-400">
                                Tahun Berdiri
                            </dt>
                            <dd className="font-medium text-slate-900 dark:text-slate-100">
                                {form.established_year ?? "-"}
                            </dd>
                        </div>
                        <div className="flex justify-between">
                            <dt className="text-slate-500 dark:text-slate-400">
                                Status
                            </dt>
                            <dd className="font-medium text-slate-900 dark:text-slate-100">
                                Aktif
                            </dd>
                        </div>
                    </dl>
                </CardContent>
            </Card>
        </div>
    );
}
