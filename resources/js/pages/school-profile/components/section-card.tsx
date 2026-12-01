import {
    Building2,
    Target,
    Users,
    MapPin,
    Phone,
    Mail,
    Globe,
    Map,
    Image,
    BookOpen,
    History,
    Linkedin,
    Facebook,
    Instagram,
    Youtube,
    Award,
    Calendar,
    Shield,
    Edit,
    ExternalLink,
    Download,
    Camera,
    Upload,
    ImageIcon,
    Plus,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Form } from "@inertiajs/react";
import FormField from "@/components/form-field";
import FormFieldWrapper from "@/components/form-field-wrapper";
import type { ComponentProps } from "react";
import type { SchoolProfile, SocialMedia } from "@/types/school-profile";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { RichEditor } from "@/components/rich-editor";
import {
    FacebookIcon,
    InstagramIcon,
    TiktokIcon,
    YouTubeIcon,
} from "@/components/icons/social-media";

type FieldConfig = ComponentProps<typeof FormField>;

const basicInfoFields: FieldConfig[] = [
    {
        name: "name",
        label: "Nama Sekolah",
        className: "sm:col-span-2",
        placeholder: "Masukkan nama sekolah",
        required: true,
    },
    { name: "tagline", label: "Tagline", placeholder: "Tagline sekolah" },
    { name: "npsn", label: "NPSN", placeholder: "Masukkan NPSN" },
    { name: "nsm", label: "NSM", placeholder: "Masukkan NSM" },
    {
        name: "accreditation",
        label: "Akreditasi",
        placeholder: "Contoh: A",
        type: "select",
        options: [
            { label: "A", value: "A" },
            { label: "B", value: "B" },
            { label: "C", value: "C" },
            { label: "Tidak Terakreditasi", value: "" },
        ],
    },
    {
        name: "accreditation_year",
        label: "Tahun Akreditasi",
        type: "number",
        placeholder: "2024",
    },
    {
        name: "established_year",
        label: "Tahun Berdiri",
        type: "number",
        placeholder: "2010",
    },
];

const visionFields: FieldConfig[] = [
    {
        name: "vision",
        label: "Visi",
        type: "textarea",
        placeholder: "Visi sekolah",
        rows: 3,
        className: "sm:col-span-2",
    },
];

const missionFields: FieldConfig[] = [
    {
        name: "mission_0",
        label: "Misi 1",
        type: "textarea",
        placeholder: "Misi pertama",
        rows: 2,
    },
    {
        name: "mission_1",
        label: "Misi 2",
        type: "textarea",
        placeholder: "Misi kedua",
        rows: 2,
    },
    {
        name: "mission_2",
        label: "Misi 3",
        type: "textarea",
        placeholder: "Misi ketiga",
        rows: 2,
    },
    {
        name: "mission_3",
        label: "Misi 4",
        type: "textarea",
        placeholder: "Misi keempat",
        rows: 2,
    },
    {
        name: "mission_4",
        label: "Misi 5",
        type: "textarea",
        placeholder: "Misi kelima",
        rows: 2,
    },
];

const headmasterFields: FieldConfig[] = [
    {
        name: "headmaster_name",
        label: "Nama Kepala Sekolah",
        className: "sm:col-span-2",
        placeholder: "Nama lengkap",
        required: true,
    },
    {
        name: "headmaster_greeting",
        label: "Sambutan Kepala Sekolah",
        type: "textarea",
        placeholder: "Sambutan resmi kepala sekolah",
        rows: 4,
        className: "sm:col-span-2",
    },
];

const addressFields: FieldConfig[] = [
    {
        name: "address",
        label: "Alamat Lengkap",
        type: "textarea",
        placeholder: "Alamat lengkap sekolah",
        rows: 2,
        className: "sm:col-span-3",
    },
    {
        name: "regency",
        label: "Kabupaten/Kota",
        placeholder: "Kabupaten/Kota",
        className: "sm:col-span-2",
    },
    { name: "postal_code", label: "Kode Pos", placeholder: "Kode pos" },
    { name: "village", label: "Kelurahan/Desa", placeholder: "Kelurahan/Desa" },
    { name: "district", label: "Kecamatan", placeholder: "Kecamatan" },
    { name: "province", label: "Provinsi", placeholder: "Provinsi" },
];

const contactFields: FieldConfig[] = [
    { name: "phone", label: "Telepon", placeholder: "(0271) 7123456" },
    { name: "whatsapp", label: "WhatsApp", placeholder: "0812-3456-7890" },
    {
        name: "email",
        label: "Email",
        type: "email",
        placeholder: "email@sekolah.sch.id",
    },
];

const coordinateFields: FieldConfig[] = [
    {
        name: "maps_embed_url",
        label: "Google Maps Embed URL",
        type: "text",
        placeholder: "https://www.google.com/maps/embed?...",
        className: "sm:col-span-2",
    },
];

const orgStructureFields: FieldConfig[] = [
    {
        name: "org_structure_image",
        label: "Gambar Struktur Organisasi",
        type: "text",
        placeholder: "/images/org-structure.png",
        className: "sm:col-span-2",
    },
];

const historyFields: FieldConfig[] = [
    {
        name: "history",
        label: "Sejarah Madrasah",
        type: "textarea",
        placeholder: "Riwayat pendirian dan perkembangan madrasah",
        rows: 4,
        className: "sm:col-span-2",
    },
];

const socialFields: FieldConfig[] = [
    {
        name: "facebook",
        label: "Facebook",
        type: "group",
        placeholder: "https://facebook.com/...",
        icon: <FacebookIcon />,
    },
    {
        name: "instagram",
        label: "Instagram",
        type: "group",
        placeholder: "https://instagram.com/...",
        icon: <InstagramIcon />,
    },
    {
        name: "youtube",
        label: "YouTube",
        type: "group",
        placeholder: "https://youtube.com/...",
        icon: <YouTubeIcon />,
    },
    {
        name: "tiktok",
        label: "Tiktok",
        type: "group",
        placeholder: "https://tiktok.com/...",
        icon: <TiktokIcon />,
    },
];

interface SectionCardProps {
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    children: React.ReactNode;
    className?: string;
}

export function SectionCard({
    title,
    description,
    icon: Icon,
    children,
    className,
}: SectionCardProps) {
    return (
        <Card className={`${className ?? ""} bg-muted/50`}>
            <CardHeader>
                <div className="flex items-start gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/20">
                        <Icon className="size-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                        <CardTitle className="text-lg">{title}</CardTitle>
                        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                            {description}
                        </p>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="pt-2">{children}</CardContent>
        </Card>
    );
}

function renderMissionFields(
    form: SchoolProfile,
    setData: (field: string, val: any) => void,
    errors: Record<string, string>,
) {
    return missionFields.map((field, index) => {
        const value = form.mission?.[index] || "";
        return (
            <FormField
                key={field.name}
                {...field}
                value={value}
                onChange={(val) => {
                    const newMission = [...(form.mission || [])];
                    newMission[index] = val as string;
                    setData("mission", newMission);
                }}
                error={errors.mission}
            />
        );
    });
}

function renderSocialFields(
    form: SchoolProfile,
    errors: Record<string, string>,
    socialMedia: SocialMedia,
    setSocialMedia: React.Dispatch<React.SetStateAction<SocialMedia>>,
) {
    return socialFields.map((field) => (
        <FormField
            key={field.name}
            {...field}
            value={socialMedia[field.name as keyof SocialMedia] ?? ""}
            onChange={(val) => {
                setSocialMedia((prev) => ({
                    ...prev,
                    [field.name as keyof SocialMedia]: String(val ?? ""),
                }));
            }}
            error={errors[field.name]}
        />
    ));
}

export function SchoolProfileMainForm({
    form,
    setData,
    errors = {},
    previewImage,
    handleImageChange,
    setSocialMedia,
    socialMedia,
}: {
    form: SchoolProfile;
    setData: (field: any, val: any) => void;
    errors?: Record<string, string>;
    previewImage: Record<string, string> | null;
    handleImageChange: (name: string, file: File | null) => void;
    setSocialMedia: React.Dispatch<React.SetStateAction<SocialMedia>>;
    socialMedia: SocialMedia;
}) {
    return (
        <div className="flex flex-col gap-4">
            {/* Informasi Pokok Lembaga */}
            <SectionCard
                title="Informasi Pokok Lembaga"
                description="Data identitas resmi madrasah sesuai dokumen pendirian dan akreditasi"
                icon={Building2}
            >
                <FormFieldWrapper cols={2}>
                    {basicInfoFields.map((field) => (
                        <FormField
                            key={field.name}
                            {...field}
                            value={form[field.name] ?? ""}
                            onChange={(val) => setData(field.name as any, val)}
                            error={errors[field.name]}
                        />
                    ))}
                </FormFieldWrapper>
            </SectionCard>

            {/* Visi & Misi */}
            <SectionCard
                title="Visi & Misi"
                description="Arah strategis dan misi operasional madrasah dalam menjalankan tri dharma pendidikan"
                icon={Target}
            >
                <FormFieldWrapper cols={1}>
                    {visionFields.map((field) => (
                        <FormField
                            key={field.name}
                            {...field}
                            value={form[field.name] ?? ""}
                            onChange={(val) => setData(field.name as any, val)}
                            error={errors[field.name]}
                        />
                    ))}
                </FormFieldWrapper>
                <Separator className="my-4" />
                <label className="mb-2 block text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Misi
                </label>
                <FormFieldWrapper cols={1}>
                    {renderMissionFields(form, setData, errors)}
                </FormFieldWrapper>
            </SectionCard>

            {/* Kepala Sekolah */}
            <SectionCard
                title="Kepala Sekolah"
                description="Informasi kepemimpinan madrasah termasuk foto dan sambutan resmi"
                icon={Users}
            >
                <FormFieldWrapper cols={2}>
                    {headmasterFields.map((field) => (
                        <FormField
                            key={field.name}
                            {...field}
                            value={form[field.name] ?? ""}
                            onChange={(val) => setData(field.name as any, val)}
                            error={errors[field.name]}
                        />
                    ))}
                </FormFieldWrapper>
            </SectionCard>

            {/* Kontak & Alamat */}
            <SectionCard
                title="Kontak & Alamat"
                description="Alamat lengkap dan informasi kontak yang dapat dihubungi publik"
                icon={MapPin}
            >
                <FormFieldWrapper cols={3}>
                    {addressFields.map((field) => (
                        <FormField
                            key={field.name}
                            {...field}
                            value={form[field.name] ?? ""}
                            onChange={(val) => setData(field.name as any, val)}
                            error={errors[field.name]}
                        />
                    ))}
                </FormFieldWrapper>
                <Separator className="my-4" />
                <FormFieldWrapper cols={3}>
                    {contactFields.map((field) => (
                        <FormField
                            key={field.name}
                            {...field}
                            value={form[field.name] ?? ""}
                            onChange={(val) => setData(field.name as any, val)}
                            error={errors[field.name]}
                        />
                    ))}
                </FormFieldWrapper>
            </SectionCard>

            {/* Titik Koordinat & Peta */}
            <SectionCard
                title="Titik Koordinat & Peta"
                description="Lokasi geografis madrasah untuk navigasi dan integrasi peta digital"
                icon={Map}
            >
                <FormFieldWrapper cols={2}>
                    {coordinateFields.map((field) => (
                        <FormField
                            key={field.name}
                            {...field}
                            value={form[field.name] ?? ""}
                            onChange={(val) => setData(field.name as any, val)}
                            error={errors[field.name]}
                        />
                    ))}
                </FormFieldWrapper>
                {form.maps_embed_url && (
                    <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
                        <iframe
                            src={form.maps_embed_url}
                            width="100%"
                            height="300"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Lokasi Sekolah"
                        />
                    </div>
                )}
            </SectionCard>

            {/* Struktur Organisasi */}
            <SectionCard
                title="Struktur Organisasi"
                description="Diagram struktur organisasi madrasah untuk tata kelola dan transparansi"
                icon={Users}
            >
                <FormFieldWrapper cols={1}>
                    <Card className="p-2">
                        <CardContent className="p-0">
                            <AspectRatio ratio={16 / 9}>
                                {previewImage?.org_structure_image ||
                                form.org_structure_image_link ? (
                                    <img
                                        src={
                                            previewImage?.org_structure_image ??
                                            (form.org_structure_image_link as string)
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
                        name="org_structure_image"
                        label="Ganti Foto Kepala Sekolah"
                        type="file"
                        className="sm:col-span-2"
                        onChange={(val) =>
                            handleImageChange(
                                "org_structure_image",
                                val as File | null,
                            )
                        }
                        error={errors.org_structure_image}
                    />{" "}
                </FormFieldWrapper>
            </SectionCard>

            {/* Sejarah */}
            <div id="richEditor">
                <SectionCard
                    title="Sejarah Madrasah"
                    description="Riwayat pendirian dan perkembangan madrasah dari masa ke masa"
                    icon={History}
                >
                    <RichEditor
                        name="history"
                        label="Sejarah Perjalanan"
                        className="sm:col-span-2"
                        value={form.history ?? ""}
                        onChange={(val) => setData("history" as any, val)}
                        error={errors.history}
                    />
                </SectionCard>
            </div>

            {/* Media Sosial */}
            <SectionCard
                title="Media Sosial & Website"
                description="Tautan resmi media sosial dan website madrasah untuk komunikasi publik"
                icon={Globe}
            >
                <FormFieldWrapper cols={2}>
                    {renderSocialFields(
                        form,
                        errors,
                        socialMedia,
                        setSocialMedia,
                    )}
                </FormFieldWrapper>
            </SectionCard>
        </div>
    );
}
