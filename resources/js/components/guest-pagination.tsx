import {
    Pagination,
    PaginationContent,
    PaginationItem,
} from "@/components/ui/pagination";
import { LinkPagination, MetaPagination } from "@/types/pagination";
import { Link } from "@inertiajs/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Item, ItemContent, ItemDescription } from "./ui/item";
import { cn } from "@/lib/utils";

export function GuestPagination({
    links,
    meta,
    className,
}: {
    links: LinkPagination;
    meta: MetaPagination;
    className?: string;
}) {
    console.log(meta);
    return (
        <div className="flex flex-col gap-2 justify-center items-center">
            <Item
                className={cn("bg-white rounded-full p-2", className)}
                variant="outline"
            >
                <ItemContent>
                    <Pagination>
                        <PaginationContent className="gap-2">
                            <PaginationItem>
                                <Button
                                    asChild={meta.current_page != 1}
                                    variant="ghost"
                                    className="rounded-full"
                                    disabled={meta.current_page == 1}
                                >
                                    {meta.current_page == 1 ? (
                                        <span className="flex items-center gap-2">
                                            <ChevronLeft />
                                            Sebelumnya
                                        </span>
                                    ) : (
                                        <Link
                                            className="flex items-center gap-2"
                                            href={links.prev ?? "#"}
                                        >
                                            <ChevronLeft />
                                            Sebelumnya
                                        </Link>
                                    )}
                                </Button>
                            </PaginationItem>
                            {meta.links.slice(1, -1).map((link) => (
                                <PaginationItem key={link.label}>
                                    <Button
                                        asChild={
                                            meta.current_page != meta.last_page
                                        }
                                        size="icon"
                                        variant={
                                            link.active ? "default" : "outline"
                                        }
                                        className="rounded-full"
                                    >
                                        {link.label}
                                    </Button>
                                </PaginationItem>
                            ))}
                            <PaginationItem>
                                <Button
                                    asChild={
                                        meta.current_page != meta.last_page
                                    }
                                    variant="ghost"
                                    className="rounded-full"
                                    disabled={
                                        meta.current_page == meta.last_page
                                    }
                                >
                                    {meta.current_page == meta.last_page ? (
                                        <span className="flex items-center gap-1">
                                            Selanjutnya
                                            <ChevronRight />
                                        </span>
                                    ) : (
                                        <Link
                                            className="flex items-center gap-1"
                                            href={links.next ?? "#"}
                                        >
                                            Selanjutnya
                                            <ChevronRight />
                                        </Link>
                                    )}
                                </Button>
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
                </ItemContent>
            </Item>
            <ItemDescription>
                Menampilkan {meta.from}-{meta.to} dari {meta.total} data
            </ItemDescription>
        </div>
    );
}
