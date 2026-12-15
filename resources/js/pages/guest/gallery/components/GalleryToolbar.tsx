import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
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

export default function GalleryToolbar({
    query,
    updateQuery,
}: GalleryToolbarProps) {
    const [search, setSearch] = useState(query.search ?? "");

    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== (query.search ?? "")) {
                updateQuery({ search: search || undefined, page: 1 });
            }
        }, 400);

        return () => clearTimeout(timer);
    }, [search, query.search]);

    return (
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-10">
            <InputGroup className="md:max-w-sm">
                <InputGroupAddon align="inline-start">
                    <Search className="size-4 text-muted-foreground" />
                </InputGroupAddon>
                <InputGroupInput
                    placeholder="Cari galeri..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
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

            <div className="flex items-center gap-4">
                {" "}
                <Select
                    value={query.category || "all"}
                    onValueChange={(value) =>
                        updateQuery({
                            category: value === "all" ? undefined : value,
                            page: 1,
                        })
                    }
                >
                    <SelectTrigger className="w-full md:w-[200px]">
                        <SelectValue placeholder="Pilih Kategori" />
                    </SelectTrigger>
                    <SelectContent>
                        {categories.map((category) => (
                            <SelectItem
                                key={category.value}
                                value={category.value}
                            >
                                {category.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Select
                    value={query.year || "all"}
                    onValueChange={(value) =>
                        updateQuery({
                            year: value === "all" ? undefined : value,
                            page: 1,
                        })
                    }
                >
                    <SelectTrigger className="w-full md:w-[160px]">
                        <SelectValue placeholder="Tahun" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem key="all" value="all">
                            Semua Tahun
                        </SelectItem>
                        {Array.from(
                            { length: new Date().getFullYear() - 2020 + 1 },
                            (_, i) => new Date().getFullYear() - i,
                        ).map((year) => (
                            <SelectItem key={year} value={year.toString()}>
                                {year}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
}
