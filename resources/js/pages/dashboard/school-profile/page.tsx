"use client";

import { Head } from "@inertiajs/react";
import { useForm } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { dashboard } from "@/routes";
import dashboardRoutes from "@/routes/dashboard";
import { SchoolProfileMainForm } from "./components/section-card";
import SchoolProfileSidebar from "./components/sidebar";
import type { SchoolProfile, SocialMedia } from "@/types/school-profile";
import { Building2, Edit } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { useEffect, useState } from "react";
import { update } from "@/routes/dashboard/school-profile";
import { can } from "@/lib/middleware";

interface SchoolProfilePageProps {
    data: SchoolProfile;
}

export default function SchoolProfilePage({ data }: SchoolProfilePageProps) {
    const canEdit = can("school-profile.edit");
    const [previewImage, setPreviewImage] = useState<Record<string, string>>(
        {},
    );

    const initialSocialMedia = {
        facebook: data.social_links.facebook ?? "",
        instagram: data.social_links.instagram ?? "",
        youtube: data.social_links.youtube ?? "",
        tiktok: data.social_links.tiktok ?? "",
    };

    const [socialMedia, setSocialMedia] =
        useState<SocialMedia>(initialSocialMedia);

    const {
        data: form,
        setData,
        put,
        transform,
        processing,
        errors,
    } = useForm<SchoolProfile>(data);

    useEffect(() => {
        setData(data);
    }, [data]);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const actionUrl = update.url(data.id);

        transform((data) => ({
            ...data,
            social_links: socialMedia,
        }));

        put(actionUrl, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                if (previewImage) {
                    Object.values(previewImage).map((url) => {
                        URL.revokeObjectURL(url as string);
                    });
                }
                setPreviewImage({});
            },
        });
    };

    const handleImageChange = (name: any, file: File | null) => {
        if (!file) {
            return;
        }

        if (previewImage?.[name]) {
            URL.revokeObjectURL(previewImage[name]);
        }

        setData(name, file);

        setPreviewImage((prev) => ({
            ...prev,
            [name]: URL.createObjectURL(file),
        }));
    };

    return (
        <>
            <Head title="Profil Sekolah" />
            <div className="p-4 md:p-6">
                <form onSubmit={submit}>
                    <div className="flex h-full flex-1 flex-col gap-4 md:gap-6 overflow-x-auto pb-4">
                        {/* Page Header */}
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary dark:bg-primary/20">
                                    <Building2 className="size-6" />
                                </div>
                                <div>
                                    <h1 className="text-2xl leading-tight font-semibold text-primary">
                                        {data.name}
                                    </h1>
                                    <p className="text-sm text-muted-foreground">
                                        Profil Sekolah & Identitas Lembaga
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-2 sm:ml-auto">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => window.location.reload()}
                                >
                                    Reset
                                </Button>
                                {canEdit && (
                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="gap-2"
                                    >
                                        {processing ? (
                                            <Spinner />
                                        ) : (
                                            <Edit className="size-4" />
                                        )}
                                        {processing
                                            ? "Menyimpan..."
                                            : "Simpan Perubahan"}
                                    </Button>
                                )}
                            </div>
                        </div>

                        {/* Main Layout: 2/3 + 1/3 */}
                        <div className="grid gap-4 md:gap-6 lg:grid-cols-12">
                            {/* Left Column - 2/3 (8 cols) */}
                            <div className="lg:col-span-8">
                                <SchoolProfileMainForm
                                    form={form}
                                    setData={setData}
                                    errors={errors}
                                    previewImage={previewImage}
                                    handleImageChange={handleImageChange}
                                    setSocialMedia={setSocialMedia}
                                    socialMedia={socialMedia}
                                />
                            </div>

                            {/* Right Column - 1/3 (4 cols) */}
                            <div className="lg:col-span-4">
                                <SchoolProfileSidebar
                                    form={form}
                                    previewImage={previewImage}
                                    handleImageChange={handleImageChange}
                                    setData={setData}
                                    errors={errors}
                                />
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
}

SchoolProfilePage.layout = {
    breadcrumbs: [
        {
            title: "Dashboard",
            href: dashboard(),
        },
        {
            title: "Profil Sekolah",
            href: dashboardRoutes.schoolProfile.index(),
        },
    ],
};
