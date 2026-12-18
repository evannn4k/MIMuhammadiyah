import { Card, CardContent } from "@/components/ui/card";
import { DEFAULT_THUMBNAIL } from "@/constans/app-constans";
import { Post } from "@/types/post";
import { Calendar, ArrowRight } from "lucide-react";
import { Link, router } from "@inertiajs/react";
import { show } from "@/routes/post";

export default function NewsCard({
    post,
    withoutImage = false,
}: {
    post: Post;
    withoutImage?: boolean;
}) {
    const url = post.slug ? show.url(post.slug) : null;

    const visitPost = () => {
        if (!url) return;
        router.visit(url);
    };

    return (
        <Card
            onClick={visitPost}
            className="p-0 gap-0 border-white/30 cursor-pointer rounded-3xl md:rounded-4xl bg-white shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between"
        >
            {!withoutImage && (
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                        src={post.image_url || DEFAULT_THUMBNAIL}
                        alt={post.title}
                        className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                </div>
            )}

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
                    <Link
                        href={url ?? "#"}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                    >
                        <span>Selengkapnya</span>
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
}
