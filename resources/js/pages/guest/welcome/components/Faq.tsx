import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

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
                <div className="flex flex-col gap-6">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="text-sm font-semibold text-amber-300 tracking-wider uppercase">
                            Frequently Asked Questions
                        </span>
                        <h2 className="text-3xl lg:text-4xl font-bold tracking-tight  mt-3 font-sans">
                            Apa yang ingin Ditanyakan?
                        </h2>
                        <p className="text-slate-100 mt-2 text-base">
                            Kami telah merangkum sejumlah informasi penting
                            untuk membantu Anda.
                        </p>
                    </div>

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
