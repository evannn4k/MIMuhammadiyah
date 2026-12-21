import { useState } from "react";
import { Award, Calendar, Trophy, User } from "lucide-react";
import type { LaravelPagination } from "@/types/pagination";
import type { Achievement } from "@/types/achievement";
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import {
    Item,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "@/components/ui/item";
import { Badge } from "@/components/ui/badge";
import { GuestPagination } from "@/components/guest-pagination";
import { DEFAULT_THUMBNAIL } from "@/constans/app-constans";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import AchievementDetailDialog from "@/components/shared/achievement-detail-dialog";

interface AchievementGridProps {
    data: LaravelPagination<Achievement>;
    updateQuery: (params: Record<string, any>) => void;
}

interface AchievementGridState {
    selectedAchievement: Achievement | null;
    isDetailOpen: boolean;
}

export default function AchievementGrid({
    data,
    updateQuery,
}: AchievementGridProps) {
    const [state, setState] = useState<AchievementGridState>({
        selectedAchievement: null,
        isDetailOpen: false,
    });

    const existsData: boolean = data.data.length > 0;

    const handleOpenDetail = (achievement: Achievement) => {
        setState({ selectedAchievement: achievement, isDetailOpen: true });
    };

    const handleCloseDetail = () => {
        setState({ selectedAchievement: null, isDetailOpen: false });
    };

    return (
        <div className="flex flex-col gap-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {existsData ? (
                    data.data.map((achievement) => (
                        <Item
                            key={achievement.id}
                            variant="outline"
                            className="bg-white rounded-3xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                            onClick={() => handleOpenDetail(achievement)}
                        >
                            <ItemMedia
                                variant="image"
                                className="!aspect-4/3 md:w-32 h-full shrink-0 rounded-xl"
                            >
                                <img
                                    src={
                                        achievement.image_url ||
                                        DEFAULT_THUMBNAIL
                                    }
                                    alt={achievement.title}
                                    className="size-full object-cover"
                                />
                            </ItemMedia>
                            <ItemContent className="flex flex-col gap-3">
                                <ItemTitle className="md:text-lg font-bold text-slate-900">
                                    {achievement.title}
                                </ItemTitle>
                                <div className="w-full flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-2 text-xs md:text-sm text-slate-500">
                                        <Calendar className="size-3.5" />
                                        {achievement.event_date
                                            ? new Date(
                                                  achievement.event_date,
                                              ).toLocaleDateString("id-ID")
                                            : achievement.year
                                              ? `${achievement.year}`
                                              : "-"}
                                    </div>
                                    <div className="text-xs flex items-center gap-1 font-medium text-amber-600">
                                        <Trophy className="size-3.5" />
                                        Juara {achievement.rank}
                                    </div>
                                </div>
                            </ItemContent>
                        </Item>
                    ))
                ) : (
                    <Empty className="bg-white border border-slate-100 rounded-3xl lg:rounded-4xl py-16">
                        <EmptyMedia variant="icon">
                            <Award className="size-6 text-muted-foreground" />
                        </EmptyMedia>
                        <EmptyHeader>
                            <EmptyTitle>Belum ada prestasi</EmptyTitle>
                            <EmptyDescription>
                                Belum ada prestasi yang sesuai dengan pencarian
                                atau filter Anda.
                            </EmptyDescription>
                        </EmptyHeader>
                    </Empty>
                )}

                {state.isDetailOpen && (
                    <AchievementDetailDialog
                        achievement={state.selectedAchievement}
                        isOpen={state.isDetailOpen}
                        onClose={handleCloseDetail}
                    />
                )}
            </div>
            {existsData && (
                <GuestPagination links={data.links} meta={data.meta} />
            )}
        </div>
    );
}
