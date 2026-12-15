import { Post as PostType } from "@/types/post";
import { ArrowRight } from "lucide-react";
import NewsCard from "@/components/shared/news-card";

export default function Post({ posts }: { posts: PostType[] }) {
    return (
        <section className="py-16 bg-white border-y border-border/60">
            <div className="container mx-auto px-6 flex flex-col gap-12">
                <div className="text-center max-w-2xl mx-auto">
                    <span className="text-sm font-semibold text-amber-300 tracking-wider uppercase">
                        Berita Terkini
                    </span>
                    <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-primary mt-3 font-sans">
                        Cerita Seputar Dunia Pendidikan{" "}
                    </h2>
                    <p className="text-slate-600 mt-2 text-base">
                        Simak cerita menarik seputar aktivitas sekolah, prestasi
                        siswa, serta momen bermakna dalam setiap perjalanan
                        kami.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <NewsCard key={post.id} post={post} />
                    ))}
                </div>

                <a
                    href="#"
                    className="inline-flex justify-center w-full items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition ease-in-out duration-300 hover:scale-105"
                >
                    <span>Lihat Semua Berita</span>
                    <ArrowRight className="w-4 h-4" />
                </a>
            </div>
        </section>
    );
}
