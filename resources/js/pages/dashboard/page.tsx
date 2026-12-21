import { Head, Link } from "@inertiajs/react";
import { dashboard } from "@/routes";
import type { DashboardProps } from "@/types/dashboard";
import DashboardStatCards from "./components/dashboard-stat-cards";
import DashboardPostChart from "./components/dashboard-post-chart";
import DashboardAchievementChart from "./components/dashboard-achievement-chart";
import DashboardPostStatusChart from "./components/dashboard-post-status-chart";
import DashboardLatestMessages from "./components/dashboard-latest-messages";
import DashboardPopularPosts from "./components/dashboard-popular-posts";
import DashboardAttentionList from "./components/dashboard-attention-list";
import { welcome } from "@/routes";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

export default function DashboardPage({
    summary,
    posts_monthly,
    achievements_by_level,
    post_status,
    latest_messages,
    popular_posts,
    attention,
}: DashboardProps) {
    return (
        <>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 md:gap-6 overflow-x-auto rounded-xl p-4 md:p-6">
                <div className="w-full flex gap-4 md:gap-6 justify-between items-center">
                    <div className="flex-1 flex flex-col gap-1">
                        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                            Dashboard
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Ringkasan konten dan aktivitas portal sekolah.
                        </p>
                    </div>
                    <Button
                        variant="outline"
                        asChild
                    >
                        <Link href={welcome.url()}>
                            <ExternalLink className="size-4" />
                            Lihat Halaman Publik
                        </Link>
                    </Button>
                </div>

                <DashboardStatCards summary={summary} />
                <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-3">
                    <div className="min-w-0 lg:col-span-2">
                        <DashboardPostChart data={posts_monthly} />
                    </div>
                    <div className="min-w-0">
                        <DashboardPostStatusChart data={post_status} />
                    </div>
                </div>
                <DashboardAchievementChart data={achievements_by_level} />
                <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-3">
                    <div className="min-w-0">
                        <DashboardLatestMessages messages={latest_messages} />
                    </div>
                    <div className="min-w-0">
                        <DashboardPopularPosts posts={popular_posts} />
                    </div>
                    <div className="min-w-0">
                        <DashboardAttentionList attention={attention} />
                    </div>
                </div>
            </div>
        </>
    );
}

DashboardPage.layout = {
    breadcrumbs: [
        {
            title: "Dashboard",
            href: dashboard(),
        },
    ],
};
