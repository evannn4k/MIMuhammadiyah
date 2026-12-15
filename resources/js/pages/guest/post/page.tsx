import { Head } from "@inertiajs/react";
import { useQueryParams } from "@/hooks/use-query-params";
import { post } from "@/routes";
import type { LaravelPagination } from "@/types/pagination";
import type { Post, PostFilters } from "@/types/post";
import { GuestPageHeader } from "@/components/shared/guest-page-header";
import PostToolbar from "./components/PostToolbar";
import PostGrid from "./components/PostGrid";

interface PostPageProps {
    data: LaravelPagination<Post>;
    filters: PostFilters;
}

export default function PostPage({ data, filters }: PostPageProps) {
    const { query, updateQuery } = useQueryParams(post.url(), filters);

    return (
        <>
            <Head title="Berita" />
            <main className="bg-slate-50 min-h-screen">
                <GuestPageHeader
                    title="Berita"
                    description="Informasi terkini seputar kegiatan, prestasi, dan momen bermakna di MI Muhammadiyah Gempolsewu."
                />
                <section className="py-16">
                    <div className="container mx-auto px-6">
                        <PostToolbar query={query} updateQuery={updateQuery} />
                        <PostGrid data={data} updateQuery={updateQuery} />
                    </div>
                </section>
            </main>
        </>
    );
}
