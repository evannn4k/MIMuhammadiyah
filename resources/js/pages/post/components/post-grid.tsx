import { Link } from "@inertiajs/react";
import {
    Clock,
    FileText,
    MoreHorizontal,
    Calendar,
    Image as ImageIcon,
    Eye,
    Pin,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardTitle,
} from "@/components/ui/card";
import type { LaravelPagination } from "@/types/pagination";
import type { Post } from "@/types/post";
import { PaginationPage } from "@/components/pagination-page";
import { show as showPost } from "@/routes/dashboard/post";
import { DEFAULT_THUMBNAIL } from "@/constans/app-constans";

interface PostTableProps {
    data: LaravelPagination<Post>;
    query: Record<string, any>;
    updateQuery: (params: Record<string, any>) => void;
}

export default function PostGrid({
    data,
    query,
    updateQuery,
}: PostTableProps) {
    return (
        <Card className="overflow-hidden bg-muted/50 pb-0">
            <CardContent>
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
                    {data.data.length > 0 ? (
                        data.data.map((post) => (
                            <Link
                                key={post.slug}
                                href={showPost.url(post?.slug!)}
                            >
                                <Card className="flex h-full cursor-pointer flex-col gap-0 overflow-hidden bg-background p-0 transition-all ease-in-out hover:shadow-xl">
                                    <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                                        <img
                                            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                                            alt={post.title}
                                            src={
                                                post.image_url ||
                                                DEFAULT_THUMBNAIL
                                            }
                                        />
                                        <div className="absolute top-2 left-2">
                                            <Badge variant="secondary">
                                                {post.status}
                                            </Badge>
                                        </div>
                                    </div>
                                    <CardContent className="flex flex-1 flex-col gap-2 p-4">
                                        <div className="flex items-center justify-between gap-2">
                                            <CardTitle className="line-clamp-2 text-wrap">
                                                {post.title}
                                            </CardTitle>
                                            <div className="flex items-center gap-2">
                                                {post.category && (
                                                    <Badge
                                                        variant="outline"
                                                        className="capitalize"
                                                    >
                                                        {post.category}
                                                    </Badge>
                                                )}
                                                {post.is_pinned && (
                                                    <Pin className="size-4" />
                                                )}
                                            </div>
                                        </div>
                                        <CardDescription className="line-clamp-2">
                                            {post.excerpt}
                                        </CardDescription>
                                        <div className="flex items-center justify-between gap-2">
                                            <CardDescription className="flex items-center gap-1.5 text-xs">
                                                <Calendar className="size-3" />
                                                {post.published_at ?? "-"}
                                            </CardDescription>
                                            <CardDescription className="text-xs">
                                                {post.author?.name ?? ""}
                                            </CardDescription>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))
                    ) : (
                        <>
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit. Quis culpa voluptates quidem nihil
                            exercitationem omnis totam quod! Delectus vel
                            ratione dolor deleniti. Dolore saepe aperiam qui
                            deleniti labore optio laboriosam!
                        </>
                    )}
                </div>
            </CardContent>
            <PaginationPage
                updateQuery={updateQuery}
                links={data.links}
                meta={data.meta}
            />
        </Card>
    );
}
