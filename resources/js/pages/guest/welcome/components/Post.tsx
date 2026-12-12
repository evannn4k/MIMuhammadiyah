import { Card, CardContent } from "@/components/ui/card";
import { DEFAULT_THUMBNAIL } from "@/constans/app-constans";
import { Post as PostType } from "@/types/post";
import { Calendar, ArrowRight } from "lucide-react";

export default function Post({ posts }: { posts: PostType[] }) {
    return (
        <section className="py-16 bg-white border-y border-border/60">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="text-sm font-semibold text-amber-300 tracking-wider uppercase">
                            Berita Terkini
                        </span>
                        <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-primary mt-3 font-sans">
                            Cerita Seputar Dunia Pendidikan{" "}
                        </h2>
                        <p className="text-slate-600 mt-2 text-base">
                            Simak cerita menarik seputar aktivitas sekolah,
                            prestasi siswa, serta momen bermakna dalam setiap
                            perjalanan kami.
                        </p>
                    </div>

                    <a
                        href="#"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                    >
                        <span>Semua Berita</span>
                        <ArrowRight className="w-4 h-4" />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <Card
                            key={post.id}
                            className="p-0 gap-0 border-white/30 rounded-2xl bg-white shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between"
                        >
                            <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                                <img
                                    src={post.image_url || DEFAULT_THUMBNAIL}
                                    alt={post.title}
                                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            <CardContent className="p-6 flex flex-col gap-4 flex-1 justify-between">
                                <div className="flex flex-col items-start gap-2.5">
                                    {post.published_at && (
                                        <div className="flex text-xs gap-1.5 bg-slate-100 text-primary px-2 py-1 rounded-full">
                                            <Calendar className="w-3.5 h-3.5" />
                                            <span>{post.published_at}</span>
                                        </div>
                                    )}

                                    <h3 className="text-lg font-semibold text-slate-900 line-clamp-2 leading-snug">
                                        {post.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                                        {post.excerpt}
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-slate-100 mt-2">
                                    <a
                                        href={"#"}
                                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                                    >
                                        <span>Selengkapnya</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </a>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
