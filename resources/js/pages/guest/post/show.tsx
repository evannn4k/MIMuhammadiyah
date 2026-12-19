import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { post as postRoutes } from "@/routes";
import { ArrowLeft, Calendar, Eye, Image as ImageIcon } from "lucide-react";
import NewsCard from "@/components/shared/news-card";
import { Post } from "@/types/post";

interface ShowPageProps {
    post: Post;
    otherPosts?: Post[];
}

export default function PostShow({ post, otherPosts }: ShowPageProps) {
    const hasExcerpt = post.excerpt && post.excerpt.trim().length > 0;
    const image =
        post.image_url !== null && post.image_url !== ""
            ? post.image_url
            : null;

    const viewsCount = post.views_count ?? 0;

    const authorName = post.author?.name ?? "Admin";

    return (
        <main className="mt-18">
            <div className="container mx-auto px-6">
                <div className="flex py-6 md:px-6">
                    <Button
                        asChild
                        variant="ghost"
                        className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
                    >
                        <Link href={postRoutes.url()}>
                            <ArrowLeft className="w-4 h-4" />
                            <span>Kembali</span>
                        </Link>
                    </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="col-span-1 md:col-span-2">
                        {/* --- Header: Back Button, Title & Metadata --- */}
                        <header className="md:px-6 pb-6 flex flex-col items-start gap-4">
                            {/* Title - centered on mobile, left on desktop */}
                            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground flex-1">
                                {post.title}
                            </h1>

                            {/* Metadata bar: Penulis | Tanggal | Views - right aligned on desktop */}
                            <div className="w-full h-6 flex-col md:flex-row flex items-start md:items-center justify-start gap-2 md:gap-4 text-sm text-slate-600 flex-1">
                                <span className="flex items-center gap-2">
                                    Penulis : {authorName}
                                </span>
                                <span className="hidden md:block">|</span>
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-3 h-3 me-1" />
                                    {post.published_at}
                                </span>
                                <span className="hidden md:block">|</span>
                                <span className="flex items-center gap-2">
                                    <Eye className="w-3 h-3 me-1" />
                                    {viewsCount} tayang
                                </span>
                            </div>
                        </header>

                        {/* --- Excerpt Section: Above Main Image --- */}
                        {hasExcerpt && (
                            <section className="md:px-6 pb-4 mx-auto mb-8">
                                <p className="text-base text-slate-600 leading-relaxed">
                                    {post.excerpt}
                                </p>
                            </section>
                        )}

                        {/* --- Main Article Image --- */}
                        {image ? (
                            <article className="rounded-lg overflow-hidden shadow-sm lg:rounded-3xl lg:shadow-md mb-8 lg:mb-12">
                                <img
                                    src={image}
                                    alt={post.title}
                                    className="w-full h-[450px] object-cover lg:h-[450px] lg:aspect-[16/9]"
                                />
                            </article>
                        ) : (
                            <div className="bg-slate-100 rounded-lg p-8 lg:p-12 text-center lg:text-left lg:mx-auto mb-8 lg:mb-12">
                                <ImageIcon className="size-8 mb-2 text-slate-400 dark:text-slate-500" />
                                <span className="text-sm text-slate-500">
                                    Belum ada gambar sampul
                                </span>
                            </div>
                        )}

                        {/* --- Article Content --- */}
                        <section className="md:px-6 pb-12 mx-auto">
                            {post.content && (
                                <div
                                    className="prose prose-slate text-slate-600 leading-relaxed text-base lg:text-lg"
                                    dangerouslySetInnerHTML={{
                                        __html: post.content,
                                    }}
                                />
                            )}
                        </section>
                    </div>

                    {/* --- "Berita Lainnya" Section --- */}
                    <div className="col-span-1 ">
                        {otherPosts && otherPosts.length > 0 ? (
                            <section className="md:px-6 pb-12">
                                <h2 className="text-xl font-medium text-primary mb-6">
                                    Berita Lainnya
                                </h2>
                                <div className="flex flex-col gap-6">
                                    {otherPosts.map((item) => (
                                        <NewsCard
                                            withoutImage
                                            key={item.id}
                                            post={item}
                                        />
                                    ))}
                                </div>
                            </section>
                        ) : (
                            <section className="px-6 pb-12 text-center mx-auto">
                                <p className="text-sm text-slate-500">
                                    Tidak ada berita lainnya
                                </p>
                            </section>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
