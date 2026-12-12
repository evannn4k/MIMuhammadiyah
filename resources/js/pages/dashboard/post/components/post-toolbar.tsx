import { useState } from "react";
import { Search, X } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "@/components/ui/input-group";

interface PostToolbarProps {
    query: Record<string, any>;
    updateQuery: (params: Record<string, any>) => void;
    onCreate: () => void;
}

const categories = [
    { value: "all", label: "Semua Kategori" },
    { value: "akademik", label: "Akademik" },
    { value: "kesiswaan", label: "Kesiswaan" },
    { value: "kegiatan", label: "Kegiatan" },
    { value: "pengumuman", label: "Pengumuman" },
    { value: "prestasi", label: "Prestasi" },
    { value: "keagamaan", label: "Keagamaan" },
    { value: "umum", label: "Umum" },
];

const statuses = [
    { value: "all", label: "Semua Status" },
    { value: "published", label: "Hanya Terbit" },
    { value: "draft", label: "Hanya Draft" },
    { value: "archived", label: "Hanya Arsip" },
];

export default function PostToolbar({
    query,
    updateQuery,
    onCreate,
}: PostToolbarProps) {
    const [search, setSearch] = useState(query.search ?? "");

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateQuery({ search: search || undefined, page: 1 });
    };

    const handleCategoryChange = (value: string) => {
        updateQuery({ category: value === "all" ? undefined : value, page: 1 });
    };

    const handleStatusChange = (value: string) => {
        updateQuery({ status: value === "all" ? undefined : value, page: 1 });
    };

    return (
        <Card className="bg-muted/50 p-4">
            <CardContent className="flex flex-col gap-4 p-0 md:flex-row md:items-center md:justify-between">
                <form
                    onSubmit={handleSearchSubmit}
                    className="flex items-center gap-2"
                >
                    <div className="flex-1 md:max-w-sm">
                        <InputGroup className="max-w-xs">
                            <InputGroupAddon align="inline-start">
                                <button
                                    type="submit"
                                    className="text-muted-foreground hover:text-foreground"
                                >
                                    <Search className="size-4" />
                                </button>
                            </InputGroupAddon>
                            <InputGroupInput
                                placeholder="Cari judul artikel, penulis, atau kata kunci..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            {search && (
                                <InputGroupAddon align="inline-end">
                                    <button
                                        type="button"
                                        className="text-muted-foreground transition-colors hover:text-foreground"
                                        onClick={() => setSearch("")}
                                    >
                                        <X className="size-4" />
                                    </button>
                                </InputGroupAddon>
                            )}
                        </InputGroup>
                    </div>
                </form>

                <div className="flex flex-wrap items-center gap-2">
                    <Select
                        value={query.category || "all"}
                        onValueChange={handleCategoryChange}
                    >
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Pilih Kategori" />
                        </SelectTrigger>
                        <SelectContent>
                            {categories.map((cat) => (
                                <SelectItem key={cat.value} value={cat.value}>
                                    {cat.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    <Select
                        value={query.status || "all"}
                        onValueChange={handleStatusChange}
                    >
                        <SelectTrigger className="w-[160px]">
                            <SelectValue placeholder="Pilih Status" />
                        </SelectTrigger>
                        <SelectContent>
                            {statuses.map((stat) => (
                                <SelectItem key={stat.value} value={stat.value}>
                                    {stat.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </CardContent>
        </Card>
    );
}
