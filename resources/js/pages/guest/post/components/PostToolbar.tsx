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

interface PostToolbarProps {
    query: Record<string, any>;
    updateQuery: (params: Record<string, any>) => void;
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

export default function PostToolbar({ query, updateQuery }: PostToolbarProps) {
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
                    placeholder="Cari berita..."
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
        </div>
    );
}
