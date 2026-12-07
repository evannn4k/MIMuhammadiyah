import { Search, X, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "@/components/ui/input-group";
import { Card, CardContent } from "@/components/ui/card";

interface GalleryToolbarProps {
    query: Record<string, any>;
    updateQuery: (params: Record<string, any>) => void;
}

const categories = [
    { value: "all", label: "Semua Kategori" },
    { value: "ekstrakurikuler", label: "Ekstrakurikuler" },
    { value: "event", label: "Event" },
    { value: "akademik", label: "Akademik" },
    { value: "keagamaan", label: "Keagamaan" },
    { value: "lainnya", label: "Lainnya" },
];

const statuses = [
    { value: "all", label: "Semua Status" },
    { value: "published", label: "Tampil Publik" },
    { value: "draft", label: "Draft" },
];

export default function GalleryToolbar({
    query,
    updateQuery,
}: GalleryToolbarProps) {
    const hasActiveFilters =
        query.search ||
        (query.category && query.category !== "all") ||
        (query.is_published && query.is_published !== "all");

    return (
        <Card className="bg-muted/50">
            <CardContent>
                {/* Search and primary filter row */}
                <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-12">
                    <div className="md:col-span-6">
                        <InputGroup className="max-w-xs">
                            <InputGroupAddon align="inline-start">
                                <Search className="size-4 text-muted-foreground" />
                            </InputGroupAddon>
                            <InputGroupInput
                                type="search"
                                name="search"
                                value={query.search ?? ""}
                                onChange={(event) =>
                                    updateQuery({
                                        search: event.target.value || undefined,
                                        page: 1,
                                    })
                                }
                                placeholder="Cari berkas atau kategori..."
                            />
                            {query.search && (
                                <InputGroupAddon align="inline-end">
                                    <button
                                        type="button"
                                        className="text-muted-foreground transition-colors hover:text-foreground"
                                        onClick={() =>
                                            updateQuery({
                                                search: undefined,
                                                page: 1,
                                            })
                                        }
                                    >
                                        <X className="size-4" />
                                    </button>
                                </InputGroupAddon>
                            )}
                        </InputGroup>
                    </div>
                    <div className="md:col-span-6 flex justify-end gap-2">
                        <Select
                            value={query.category ?? "all"}
                            onValueChange={(value) =>
                                updateQuery({
                                    category:
                                        value === "all" ? undefined : value,
                                    page: 1,
                                })
                            }
                        >
                            <SelectTrigger id="filter-category">
                                <SelectValue placeholder="Semua Kategori" />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map((cat) => (
                                    <SelectItem
                                        key={cat.value}
                                        value={cat.value}
                                    >
                                        {cat.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Select
                            value={query.is_published ?? "all"}
                            onValueChange={(value) =>
                                updateQuery({
                                    is_published:
                                        value === "all" ? undefined : value,
                                    page: 1,
                                })
                            }
                        >
                            <SelectTrigger id="filter-status">
                                <SelectValue placeholder="Semua Status" />
                            </SelectTrigger>
                            <SelectContent>
                                {statuses.map((st) => (
                                    <SelectItem key={st.value} value={st.value}>
                                        {st.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        {hasActiveFilters && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                    updateQuery({
                                        search: undefined,
                                        category: undefined,
                                        is_published: undefined,
                                        page: 1,
                                    })
                                }
                                className="h-8 px-3"
                            >
                                <RotateCcw className="mr-1 size-3" />
                                Reset Filter
                            </Button>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
