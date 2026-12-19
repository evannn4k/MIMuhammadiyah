import {
    Pagination,
    PaginationContent,
    PaginationItem,
} from "@/components/ui/pagination";
import { LinkPagination, MetaPagination } from "@/types/pagination";
import { Link } from "@inertiajs/react";
import {
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
} from "lucide-react";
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
    return (
        <div className="flex flex-col gap-2 justify-center items-center">
            <Item
                className={cn("bg-white rounded-full p-2", className)}
                variant="outline"
            >
                <ItemContent className="">
                    <Pagination>
                        <PaginationContent className="gap-2">
                            <PaginationItem>
                                <Button
                                    asChild={meta.current_page != 1}
                                    variant="outline"
                                    size="icon"
                                    className="rounded-full"
                                    disabled={meta.current_page == 1}
                                >
                                    {meta.current_page == 1 ? (
                                        <span className="flex items-center gap-2">
                                            <ChevronsLeft />
                                        </span>
                                    ) : (
                                        <Link
                                            preserveScroll
                                            className="flex items-center gap-2"
                                            href={links.first ?? "#"}
                                        >
                                            <ChevronsLeft />
                                        </Link>
                                    )}
                                </Button>
                            </PaginationItem>
                            <PaginationItem>
                                <Button
                                    asChild={meta.current_page != 1}
                                    variant="outline"
                                    size="icon"
                                    className="rounded-full"
                                    disabled={meta.current_page == 1}
                                >
                                    {meta.current_page == 1 ? (
                                        <span className="flex items-center gap-2">
                                            <ChevronLeft />
                                        </span>
                                    ) : (
                                        <Link
                                            preserveScroll
                                            className="flex items-center gap-2"
                                            href={links.prev ?? "#"}
                                        >
                                            <ChevronLeft />
                                        </Link>
                                    )}
                                </Button>
                            </PaginationItem>
                            <PaginationItem>
                                <ItemDescription className="px-2">
                                    {meta.current_page} dari {meta.last_page}{" "}
                                    halaman
                                </ItemDescription>
                            </PaginationItem>
                            <PaginationItem>
                                <Button
                                    asChild={
                                        meta.current_page != meta.last_page
                                    }
                                    variant="outline"
                                    size="icon"
                                    className="rounded-full"
                                    disabled={
                                        meta.current_page == meta.last_page
                                    }
                                >
                                    {meta.current_page == meta.last_page ? (
                                        <span className="flex items-center gap-1">
                                            <ChevronRight />
                                        </span>
                                    ) : (
                                        <Link
                                            preserveScroll
                                            className="flex items-center gap-1"
                                            href={links.next ?? "#"}
                                        >
                                            <ChevronRight />
                                        </Link>
                                    )}
                                </Button>
                            </PaginationItem>
                            <PaginationItem>
                                <Button
                                    asChild={
                                        meta.current_page != meta.last_page
                                    }
                                    variant="outline"
                                    size="icon"
                                    className="rounded-full"
                                    disabled={
                                        meta.current_page == meta.last_page
                                    }
                                >
                                    {meta.current_page == meta.last_page ? (
                                        <span className="flex items-center gap-1">
                                            <ChevronsRight />
                                        </span>
                                    ) : (
                                        <Link
                                            preserveScroll
                                            className="flex items-center gap-1"
                                            href={links.last ?? "#"}
                                        >
                                            <ChevronsRight />
                                        </Link>
                                    )}
                                </Button>
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
                </ItemContent>
            </Item>
        </div>
    );
}
