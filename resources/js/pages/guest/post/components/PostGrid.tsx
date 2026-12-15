import { FileText } from "lucide-react";
import type { LaravelPagination } from "@/types/pagination";
import type { Post } from "@/types/post";
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import NewsCard from "@/components/shared/news-card";
import { GuestPagination } from "@/components/guest-pagination";

interface PostGridProps {
    data: LaravelPagination<Post>;
    updateQuery: (params: Record<string, any>) => void;
}

export default function PostGrid({ data, updateQuery }: PostGridProps) {
    const existsData: boolean = data.data.length > 0;

    return (
        <div className="flex flex-col gap-10">
            {existsData ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.data.map((post) => (
                        <NewsCard key={post.id} post={post} />
                    ))}
                </div>
            ) : (
                <Empty className="bg-white border border-slate-100 rounded-3xl lg:rounded-4xl py-16">
                    <EmptyMedia variant="icon">
                        <FileText className="size-6 text-muted-foreground" />
                    </EmptyMedia>
                    <EmptyHeader>
                        <EmptyTitle>Belum ada berita</EmptyTitle>
                        <EmptyDescription>
                            Belum ada berita yang sesuai dengan pencarian atau
                            filter Anda.
                        </EmptyDescription>
                    </EmptyHeader>
                </Empty>
            )}

            {existsData && (
                <GuestPagination links={data.links} meta={data.meta} />
            )}
        </div>
    );
}
