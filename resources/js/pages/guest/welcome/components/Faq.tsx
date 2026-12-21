import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeader } from "@/components/shared/section-header";

export default function Faq() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs = [
        {
            question: "Bagaimana cara melakukan pendaftaran siswa baru?",
            answer: "Pendaftaran dapat dilakukan secara online melalui website resmi PPDB Madrasah atau datang langsung ke kantor sekretariat pendaftaran di Jl. Raya Gempolsewu No. 1.",
        },
        {
            question: "Apa saja syarat pendaftaran peserta didik baru?",
            answer: "Syarat utama meliputi akta kelahiran, kartu keluarga, ijazah TK/RA (jika ada), serta pas foto terbaru.",
        },
        {
            question: "Apa keunggulan kurikulum di MI Muhammadiyah Gempolsewu?",
            answer: "Kami memadukan Kurikulum Nasional (Kemenag & Kemendikbud) dengan penguatan nilai-nilai ISMUBA (Al-Islam, Kemuhammadiyahan, dan Bahasa Arab) serta program Tahfidz Al-Qur'an.",
        },
    ];

    return (
        <section className="py-12 bg-primary border-y border-border text-white">
            <div className="container max-w-4xl mx-auto px-6">
                <div className="flex flex-col">
                    <SectionHeader
                        badge="Frequently Asked Questions"
                        title="Apa yang ingin Ditanyakan?"
                        description="Kami telah merangkum sejumlah informasi penting untuk membantu Anda."
                    />

                    <Accordion type="single" collapsible>
                        {faqs.map((faq, index) => (
                            <AccordionItem className="m-4" key={index} value={String(index)}>
                                <AccordionTrigger className="text-[20px] font-medium [&>svg]:text-white">
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className="text-sm text-slate-100 leading-relaxed">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
}
