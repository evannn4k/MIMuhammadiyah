import { Head, router } from "@inertiajs/react";
import { dashboard } from "@/routes";
import dashboardRoutes from "@/routes/dashboard";
import { useQueryParams } from "@/hooks/use-query-params";
import { queryMock, mockSummary } from "./mock";
import type { Post, PostFilters, PostSummary } from "@/types/post";
import PostHeaderSection from "./components/post-header-section";
import PostCardSummary from "./components/post-card-summary";
import PostToolbar from "./components/post-toolbar";
import PostGrid from "./components/post-grid";
import { index as postIndex, show as postShow } from "@/routes/dashboard/post";
import { create } from "@/routes/dashboard/post";
import { useState } from "react";
import { LaravelPagination } from "@/types/pagination";

interface PostPageProps {
    filters: PostFilters;
    data: LaravelPagination<Post>;
    summary: PostSummary;
}

export default function PostPage({ filters, data, summary }: PostPageProps) {
    const indexUrl = postIndex.url({});
    const { query, updateQuery } = useQueryParams(indexUrl, filters);
    const [processing, setProcessing] = useState<boolean>(false);

    const handleCreate = () => {
        router.post(
            create.url(),
            {},
            {
                onStart: () => {
                    setProcessing(true);
                },
                onFinish: () => {
                    setProcessing(false);
                },
            },
        );
    };

    return (
        <>
            <Head title="Manajemen Berita & Informasi" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <PostHeaderSection
                    processing={processing}
                    onCreatePost={handleCreate}
                />

                <PostCardSummary summary={mockSummary()} />

                <PostToolbar
                    query={query}
                    updateQuery={updateQuery}
                    onCreate={() => console.log("create")}
                />

                <PostGrid data={data} query={query} updateQuery={updateQuery} />
            </div>
        </>
    );
}

PostPage.layout = {
    breadcrumbs: [
        {
            title: "Dashboard",
            href: dashboard(),
        },
        {
            title: "Manajemen Berita & Informasi",
            href: dashboardRoutes.post.index(),
        },
    ],
};
