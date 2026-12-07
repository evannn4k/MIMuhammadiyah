import {
    Item,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "@/components/ui/item";
import type { ReactNode } from "react";

interface DetailDataProps {
    title: string;
    value: ReactNode;
    icon?: ReactNode;
}

export function DetailData({ title, value, icon }: DetailDataProps) {
    return (
        <Item className="p-0">
            {icon && (
                <ItemMedia variant="icon">
                    <span className="text-primary">{icon}</span>
                </ItemMedia>
            )}
            <ItemContent className="gap-0">
                <ItemTitle className="text-xs font-medium text-muted-foreground ">
                    {title}
                </ItemTitle>
                <ItemDescription className="text-2xl font-bold text-foreground/80">
                    {value}
                </ItemDescription>
            </ItemContent>
        </Item>
    );
}
