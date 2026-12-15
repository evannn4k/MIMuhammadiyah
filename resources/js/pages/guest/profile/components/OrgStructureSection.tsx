import { useState } from "react";
import { Users, ZoomIn, ImageIcon, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogTrigger,
} from "@/components/ui/dialog";
import { AspectRatio } from "@/components/ui/aspect-ratio";

interface OrgStructureSectionProps {
    org_structure_image_link?: string | null;
    name?: string;
}

export default function OrgStructureSection({
    org_structure_image_link,
    name = "Madrasah",
}: OrgStructureSectionProps) {
    const [isOpen, setIsOpen] = useState(false);

    const imageUrl = org_structure_image_link || null;

    return (
        <section className="py-20" data-aos="fade-up" data-aos-delay="350">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-12">
                    <span className="text-amber-300 font-semibold text-sm tracking-wider uppercase block mb-2">
                        STRUKTUR ORGANISASI
                    </span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 font-sans">
                        Bagan Tata Kelola & Organisasi
                    </h2>
                    <p className="mt-2 text-slate-600 max-w-xl mx-auto text-sm lg:text-base">
                        Struktur kepemimpinan dan koordinasi pengurus {name}{" "}
                        untuk transparansi dan efektivitas kelembagaan.
                    </p>
                </div>

                <div className="bg-white rounded-4xl p-6 lg:p-10 shadow-sm border border-slate-100">
                    {imageUrl ? (
                        <div className="space-y-4">
                            <div
                                className="relative group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 cursor-pointer shadow-inner"
                                onClick={() => setIsOpen(true)}
                            >
                                <img
                                    src={imageUrl}
                                    alt={`Struktur Organisasi ${name}`}
                                    className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-[1.02]"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-medium text-sm">
                                    <ZoomIn className="w-5 h-5" />
                                    Perbesar Bagan
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <Button
                                    variant="outline"
                                    onClick={() => setIsOpen(true)}
                                    className="gap-2 text-slate-700"
                                >
                                    <ZoomIn className="w-4 h-4" />
                                    Perbesar Bagan Organisasi
                                </Button>
                            </div>

                            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                                <DialogContent className="w-full max-w-none sm:max-w-3xl lg:max-w-4xl max-h-[90vh] h-full flex flex-col">
                                    <DialogHeader className="p-4 border-b border-slate-100">
                                        <DialogTitle>
                                            Struktur Organisasi {name}
                                        </DialogTitle>
                                        <DialogDescription>
                                            Bagan lengkap struktur kepengurusan
                                            dan tata kelola kelembagaan.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="mt-4 h-full flex items-center justify-center">
                                        <img
                                            src={imageUrl}
                                            alt={`Struktur Organisasi ${name} Full`}
                                            className="rounded-lg shadow max-w-full"
                                        />
                                    </div>
                                </DialogContent>
                            </Dialog>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-16 gap-3 text-slate-400 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
                            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                                <ImageIcon className="w-6 h-6" />
                            </div>
                            <p className="text-sm font-medium text-slate-600">
                                Bagan struktur organisasi belum diunggah.
                            </p>
                            <p className="text-xs text-slate-400">
                                Silakan unggah melalui panel admin dashboard
                                Profil Sekolah.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
