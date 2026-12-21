import { Post as PostType } from "@/types/post";
import { ArrowRight } from "lucide-react";
import NewsCard from "@/components/shared/news-card";
import { SectionHeader } from "@/components/shared/section-header";

export default function Post({ posts }: { posts: PostType[] }) {
    return (
        <section className="py-16 bg-white border-y border-border/60">
            <div className="container mx-auto px-6">
                <SectionHeader
                    badge="Berita Terkini"
                    title="Cerita Seputar Dunia Pendidikan"
                    description="Simak cerita menarik seputar aktivitas sekolah, prestasi siswa, serta momen bermakna dalam setiap perjalanan kami."
                    secondary
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <NewsCard key={post.id} post={post} />
                    ))}
                </div>

                <a
                    href="#"
                    className="inline-flex justify-center w-full mt-12 items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition ease-in-out duration-300 hover:scale-105"
                >
                    <span>Lihat Semua Berita</span>
                    <ArrowRight className="w-4 h-4" />
                </a>
            </div>
        </section>
    );
}
