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

                    {/*<div className="space-y-4 mt-6">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="border-b border-slate-200 pb-4"
                            >
                                <button
                                    onClick={() =>
                                        setOpenIndex(
                                            openIndex === index ? null : index,
                                        )
                                    }
                                    className="flex w-full items-center justify-between text-left text-[20px] font-medium "
                                >
                                    <span>{faq.question}</span>
                                    <ChevronDown
                                        className={`h-6 w-6 text-white transition-transform duration-300 ${
                                            openIndex === index
                                                ? "rotate-180"
                                                : ""
                                        }`}
                                    />
                                </button>
                                {openIndex === index && (
                                    <p className="mt-4 text-sm text-slate-100 leading-relaxed">
                                        {faq.answer}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>*/}

                    <Accordion type="single" collapsible>
                        {faqs.map((faq, index) => (
                            <AccordionItem value={String(index)}>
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
