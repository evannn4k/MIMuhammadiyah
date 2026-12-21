import { Link } from "@inertiajs/react";
import { Eye } from "lucide-react";
import {
    Card,
    CardAction,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { index as postIndex, show as showPost } from "@/routes/dashboard/post";
import { formatDate } from "@/lib/utils";
import type { DashboardPopularPost } from "@/types/dashboard";

interface DashboardPopularPostsProps {
    posts: DashboardPopularPost[];
}

export default function DashboardPopularPosts({
    posts,
}: DashboardPopularPostsProps) {
    return (
        <Card className="min-w-0 bg-muted/50">
            <CardHeader>
                <CardTitle>Berita Terpopuler</CardTitle>
            </CardHeader>
            <CardContent className="min-w-0 flex flex-col gap-2">
                {posts.length === 0 ? (
                    <p className="py-6 text-center text-sm text-muted-foreground">
                        Belum ada berita terbit.
                    </p>
                ) : (
                    <ul className="flex flex-col divide-y">
                        {posts.map((post) => (
                            <li key={post.id}>
                                <Link
                                    href={showPost.url(post.slug)}
                                    className="-mx-2 flex flex-col gap-1 rounded-md px-2 py-3 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    <span className="line-clamp-2 text-sm font-medium">
                                        {post.title}
                                    </span>
                                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs text-muted-foreground">
                                        <span className="inline-flex items-center gap-1">
                                            <Eye
                                                className="size-3.5"
                                                aria-hidden="true"
                                            />
                                            {post.views_count.toLocaleString(
                                                "id-ID",
                                            )}{" "}
                                            kali dibaca
                                        </span>
                                        {post.published_at && (
                                            <span>
                                                {formatDate(post.published_at)}
                                            </span>
                                        )}
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
                <Button asChild variant="link" size="sm" className="mx-auto">
                    <Link href={postIndex.url()}>Lihat semua</Link>
                </Button>
            </CardContent>
        </Card>
    );
}
