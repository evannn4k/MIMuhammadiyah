import {
    Pagination,
    PaginationContent,
    PaginationItem,
} from "@/components/ui/pagination";
import { Field, FieldLabel } from "@/components/ui/field";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { LinkPagination, MetaPagination } from "@/types/pagination";
import { Link } from "@inertiajs/react";
import {
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Item, ItemContent, ItemDescription } from "@/components/ui/item";
import { cn } from "@/lib/utils";

export function ContactMessagePagination({
    links,
    meta,
    className,
}: {
    links: LinkPagination;
    meta: MetaPagination;
    className?: string;
}) {
    return (
        <div className="border-t flex flex-row items-center justify-center gap-6 p-4 bg-muted/50">
            <Pagination>
                <PaginationContent className="gap-2">
                    <PaginationItem>
                        <Button
                            asChild={meta.current_page != 1}
                            size="icon"
                            className="bg-background"
                            variant="outline"
                            disabled={meta.current_page == 1}
                        >
                            {meta.current_page == 1 ? (
                                <span>
                                    <ChevronsLeft />
                                </span>
                            ) : (
                                <Link href={links.first ?? "#"}>
                                    <ChevronsLeft />
                                </Link>
                            )}
                        </Button>
                    </PaginationItem>
                    <PaginationItem>
                        <Button
                            asChild={meta.current_page != 1}
                            size="icon"
                            className="bg-background"
                            variant="outline"
                            disabled={meta.current_page == 1}
                        >
                            {meta.current_page == 1 ? (
                                <span>
                                    <ChevronLeft />
                                </span>
                            ) : (
                                <Link href={links.prev ?? "#"}>
                                    <ChevronLeft />
                                </Link>
                            )}
                        </Button>
                    </PaginationItem>
                    <PaginationItem>
                        <ItemDescription className="px-2">
                            {meta.current_page} dari {meta.last_page} halaman
                        </ItemDescription>
                    </PaginationItem>
                    <PaginationItem>
                        <Button
                            asChild={meta.current_page != meta.last_page}
                            size="icon"
                            className="bg-background"
                            variant="outline"
                            disabled={meta.current_page == meta.last_page}
                        >
                            {meta.current_page == meta.last_page ? (
                                <span>
                                    <ChevronRight />
                                </span>
                            ) : (
                                <Link href={links.next ?? "#"}>
                                    <ChevronRight />
                                </Link>
                            )}
                        </Button>
                    </PaginationItem>
                    <PaginationItem>
                        <Button
                            asChild={meta.current_page != meta.last_page}
                            size="icon"
                            className="bg-background"
                            variant="outline"
                            disabled={meta.current_page == meta.last_page}
                        >
                            {meta.current_page == meta.last_page ? (
                                <span>
                                    <ChevronsRight />
                                </span>
                            ) : (
                                <Link href={links.last ?? "#"}>
                                    <ChevronsRight />
                                </Link>
                            )}
                        </Button>
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
        </div>
    );
}
