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

interface AchievementGridProps {
    data: LaravelPagination<Achievement>;
    updateQuery: (params: Record<string, any>) => void;
}

export default function AchievementGrid({
    data,
    updateQuery,
}: AchievementGridProps) {
    const existsData: boolean = data.data.length > 0;

    const getLevelBadgeVariant = (level: string) => {
        switch (level) {
            case "nasional":
            case "internasional":
                return "success";
            case "provinsi":
            case "kabupaten":
                return "info";
            default:
                return "secondary";
        }
    };

    return (
        <div className="flex flex-col gap-10">
            {existsData ? (
                <div className="flex flex-col gap-4">
                    {data.data.map((achievement) => (
                        <Item
                            key={achievement.id}
                            variant="outline"
                            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row items-start md:items-center gap-6"
                        >
                            <ItemMedia
                                variant="image"
                                className="size-24 md:size-32 shrink-0"
                            >
                                <AspectRatio ratio={4 / 3} className="rounded-xl overflow-hidden">
                                    <img
                                        src={
                                            achievement.image_url ||
                                            DEFAULT_THUMBNAIL
                                        }
                                        alt={achievement.title}
                                        className="size-full object-cover"
                                    />
                                </AspectRatio>
                            </ItemMedia>
                            <ItemContent className="flex flex-1 flex-col gap-2">
                                <div className="flex flex-wrap items-center gap-2">
                                    <Badge
                                        variant={getLevelBadgeVariant(
                                            achievement.level,
                                        )}
                                    >
                                        {achievement.level.toUpperCase()}
                                    </Badge>
                                    <Badge
                                        variant="outline"
                                        className="capitalize"
                                    >
                                        {achievement.category.replace("_", " ")}
                                    </Badge>
                                    {achievement.year && (
                                        <span className="text-xs text-muted-foreground flex items-center gap-1 ml-auto">
                                            <Calendar className="size-3.5" />
                                            {achievement.year}
                                        </span>
                                    )}
                                </div>
                                <ItemTitle className="text-lg font-bold text-slate-900">
                                    {achievement.title}
                                </ItemTitle>
                                {achievement.description && (
                                    <ItemDescription className="line-clamp-2 text-sm text-slate-600">
                                        {achievement.description}
                                    </ItemDescription>
                                )}
                                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                                    {achievement.rank && (
                                        <span className="flex items-center gap-1 font-medium text-amber-600">
                                            <Trophy className="size-3.5" />
                                            Juara {achievement.rank}
                                        </span>
                                    )}
                                    <span className="flex items-center gap-1">
                                        <User className="size-3.5" />
                                        {achievement.recipient_name}
                                    </span>
                                    {achievement.organizer && (
                                        <span className="flex items-center gap-1">
                                            <Award className="size-3.5" />
                                            {achievement.organizer}
                                        </span>
                                    )}
                                </div>
                            </ItemContent>
                        </Item>
                    ))}
                </div>
            ) : (
                <Empty className="bg-white border border-slate-100 rounded-3xl lg:rounded-4xl py-16">
                    <EmptyMedia variant="icon">
                        <Award className="size-6 text-muted-foreground" />
                    </EmptyMedia>
                    <EmptyHeader>
                        <EmptyTitle>Belum ada prestasi</EmptyTitle>
                        <EmptyDescription>
                            Belum ada prestasi yang sesuai dengan pencarian atau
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
