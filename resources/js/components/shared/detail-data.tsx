import {
    Item,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "@/components/ui/item";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface DetailDataProps {
    title: string;
    value: ReactNode;
    icon?: ReactNode;
    className?: string;
}

export function DetailData({ title, value, icon, className }: DetailDataProps) {
    return (
        <Item className={cn(className, "p-0")}>
            {icon && (
                <ItemMedia variant="icon">
                    <span className="text-primary">{icon}</span>
                </ItemMedia>
            )}
            <ItemContent className="gap-1">
                <ItemTitle className="text-xs font-medium text-muted-foreground">
                    {title}
                </ItemTitle>
                <ItemDescription className="text-base text-foreground/80 text-wrap line-clamp-none">
                    {value}
                </ItemDescription>
            </ItemContent>
        </Item>
    );
}
