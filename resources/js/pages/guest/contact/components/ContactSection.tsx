import { useForm } from "@inertiajs/react";
import { toast } from "sonner";
import {
    Facebook,
    Instagram,
    MapPin,
    Music2,
    Send,
    Youtube,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import FormField from "@/components/form-field";
import { FormFieldWrapper } from "@/components/form-field-wrapper";
import type { ContactInfo, ContactMessageForm } from "@/types/contact";

const subjectOptions = [
    { label: "Pendaftaran Siswa Baru", value: "Pendaftaran Siswa Baru" },
    { label: "Informasi Umum", value: "Informasi Umum" },
    { label: "Keluhan/Saran", value: "Keluhan/Saran" },
    { label: "Kerjasama", value: "Kerjasama" },
    { label: "Lainnya", value: "Lainnya" },
];

const socialIcons = {
    facebook: Facebook,
    instagram: Instagram,
    youtube: Youtube,
    tiktok: Music2,
};

interface ContactSectionProps {
    contact: ContactInfo;
}

export default function ContactSection({ contact }: ContactSectionProps) {
    const { data, setData, errors } = useForm<ContactMessageForm>({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        // TODO(backend): kirim data ke endpoint store pesan kontak.
        toast.info("Fitur pengiriman pesan akan segera tersedia.");
    };

    const socialLinks = Object.entries(contact.social_links).filter(
        (entry): entry is [keyof typeof socialIcons, string] =>
            Boolean(entry[1]),
    );

    const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`;

    return (
        <section className="py-20 bg-slate-100/60" data-aos="fade-up">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
                    <Card className="h-full">
                        <CardContent className="flex flex-col gap-6">
                            <div className="flex flex-col gap-2">
                                <h2 className="text-2xl font-bold text-slate-900 lg:text-3xl">
                                    Kirim Pesan
                                </h2>
                                <p className="text-sm leading-relaxed text-slate-600">
                                    Isi formulir di bawah ini, kami akan
                                    menghubungi Anda kembali secepatnya.
                                </p>
                            </div>

                            <form
                                onSubmit={submit}
                                className="flex flex-col gap-4"
                            >
                                <FormFieldWrapper cols={2}>
                                    <FormField
                                        name="name"
                                        label="Nama Lengkap"
                                        required
                                        placeholder="Nama lengkap Anda"
                                        value={data.name}
                                        onChange={(value) =>
                                            setData("name", value as string)
                                        }
                                        error={errors.name}
                                    />
                                    <FormField
                                        name="email"
                                        type="email"
                                        label="Email"
                                        required
                                        placeholder="nama@email.com"
                                        value={data.email}
                                        onChange={(value) =>
                                            setData("email", value as string)
                                        }
                                        error={errors.email}
                                    />
                                    <FormField
                                        name="phone"
                                        type="text"
                                        label="Telepon"
                                        placeholder="08xxxxxxxxxx"
                                        value={data.phone}
                                        onChange={(value) =>
                                            setData("phone", value as string)
                                        }
                                        error={errors.phone}
                                    />
                                    <FormField
                                        name="subject"
                                        type="select"
                                        label="Subjek"
                                        required
                                        placeholder="Pilih subjek"
                                        options={subjectOptions}
                                        value={data.subject}
                                        onChange={(value) =>
                                            setData("subject", value as string)
                                        }
                                        error={errors.subject}
                                    />
                                    <FormField
                                        name="message"
                                        type="textarea"
                                        label="Pesan"
                                        required
                                        rows={5}
                                        placeholder="Tulis pesan Anda di sini..."
                                        className="sm:col-span-2"
                                        value={data.message}
                                        onChange={(value) =>
                                            setData("message", value as string)
                                        }
                                        error={errors.message}
                                    />
                                </FormFieldWrapper>

                                <Button
                                    type="submit"
                                    className="self-start gap-2"
                                >
                                    <Send className="size-4" />
                                    Kirim Pesan
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    <div className="flex flex-col gap-8">
                        <Card className="overflow-hidden py-0">
                            {contact.maps_embed_url ? (
                                <iframe
                                    src={contact.maps_embed_url}
                                    title="Lokasi MI Muhammadiyah Gempolsewu"
                                    className="h-[320px] w-full border-0"
                                    allowFullScreen
                                    loading="lazy"
                                />
                            ) : (
                                <div className="flex h-[320px] flex-col items-center justify-center gap-3 px-6 text-center">
                                    <MapPin className="size-10 text-slate-300" />
                                    <div className="flex flex-col gap-1">
                                        <h3 className="font-semibold text-slate-800">
                                            Peta Belum Tersedia
                                        </h3>
                                        <p className="text-sm text-slate-500">
                                            Silakan kunjungi langsung alamat
                                            sekolah kami.
                                        </p>
                                    </div>
                                    <Button asChild variant="outline">
                                        <a
                                            href={mapsSearchUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Buka di Google Maps
                                        </a>
                                    </Button>
                                </div>
                            )}
                        </Card>

                        <Card>
                            <CardContent className="flex flex-col gap-4">
                                <h3 className="text-lg font-semibold text-slate-900">
                                    Ikuti Kami
                                </h3>
                                <div className="flex flex-wrap gap-3">
                                    {socialLinks.map(([platform, url]) => {
                                        const Icon = socialIcons[platform];

                                        return (
                                            <a
                                                key={platform}
                                                href={url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={platform}
                                                className="flex size-11 items-center justify-center rounded-full border text-slate-600 transition-colors hover:border-primary hover:text-primary"
                                            >
                                                <Icon className="size-5" />
                                            </a>
                                        );
                                    })}
                                </div>
                                <p className="text-sm leading-relaxed text-slate-600">
                                    Ikuti media sosial kami untuk mendapatkan
                                    informasi dan update terbaru tentang
                                    kegiatan sekolah.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
}
