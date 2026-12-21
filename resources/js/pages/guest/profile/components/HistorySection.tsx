import { SectionHeader } from "@/components/shared/section-header";

export default function HistorySection({ history }: { history: string }) {
    return (
        <section className="py-20" data-aos="fade-up" data-aos-delay="300">
            <div className="container mx-auto px-6 max-w-4xl">
                <SectionHeader
                    badge="SEJARAH"
                    title="Perjalanan Kami"
                    secondary
                />

                <div
                    className="bg-white rounded-4xl p-8 lg:p-14 shadow-sm border border-slate-100 prose prose-slate max-w-none"
                    dangerouslySetInnerHTML={{ __html: history }}
                />
            </div>
        </section>
    );
}
