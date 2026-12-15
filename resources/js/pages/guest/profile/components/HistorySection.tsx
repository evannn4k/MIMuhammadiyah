export default function HistorySection({ history }: { history: string }) {
    return (
        <section className="py-20" data-aos="fade-up" data-aos-delay="300">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-12">
                    <span className="text-amber-300 font-semibold text-sm tracking-wider uppercase block mb-2">
                        SEJARAH
                    </span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-slate-900">
                        Perjalanan Kami
                    </h2>
                </div>

                <div
                    className="bg-white rounded-4xl p-8 lg:p-14 shadow-sm border border-slate-100 prose prose-slate max-w-none"
                    dangerouslySetInnerHTML={{ __html: history }}
                />
            </div>
        </section>
    );
}
