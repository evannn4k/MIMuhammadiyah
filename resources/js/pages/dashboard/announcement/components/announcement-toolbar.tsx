import { useEffect, useState } from "react";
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

interface AnnouncementToolbarProps {
    query: Record<string, any>;
    updateQuery: (params: Record<string, any>) => void;
}

const periodOptions = [
    { value: "all", label: "Semua Periode" },
    { value: "active", label: "Aktif" },
    { value: "upcoming", label: "Akan Datang" },
    { value: "ended", label: "Berakhir" },
];

export default function AnnouncementToolbar({
    query,
    updateQuery,
}: AnnouncementToolbarProps) {
    const [searchValue, setSearchValue] = useState(query.search ?? "");

    useEffect(() => {
        setSearchValue(query.search ?? "");
    }, [query.search]);

    useEffect(() => {
        if (searchValue === (query.search ?? "")) {
            return;
        }

        const timer = setTimeout(() => {
            updateQuery({ search: searchValue || undefined, page: 1 });
        }, 400);

        return () => clearTimeout(timer);
    }, [searchValue, query.search, updateQuery]);

    const handlePeriodChange = (value: string) => {
        updateQuery({
            period: value === "all" ? undefined : value,
            page: 1,
        });
    };

    return (
        <Card className="bg-muted/50 p-4">
            <CardContent className="flex flex-col gap-4 p-0 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-1 items-center gap-2">
                    <div className="w-full md:max-w-sm">
                        <InputGroup className="w-full max-w-xs">
                            <InputGroupAddon align="inline-start">
                                <Search className="size-4 text-muted-foreground" />
                            </InputGroupAddon>
                            <InputGroupInput
                                type="search"
                                name="search"
                                aria-label="Cari pengumuman"
                                value={searchValue}
                                onChange={(e) =>
                                    setSearchValue(e.target.value)
                                }
                                placeholder="Cari judul atau isi pengumuman..."
                            />
                            {searchValue && (
                                <InputGroupAddon align="inline-end">
                                    <button
                                        type="button"
                                        aria-label="Hapus pencarian"
                                        className="text-muted-foreground transition-colors hover:text-foreground"
                                        onClick={() => setSearchValue("")}
                                    >
                                        <X className="size-4" />
                                    </button>
                                </InputGroupAddon>
                            )}
                        </InputGroup>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Select
                        value={query.period ?? "all"}
                        onValueChange={handlePeriodChange}
                    >
                        <SelectTrigger
                            className="w-[180px]"
                            aria-label="Filter periode pengumuman"
                        >
                            <SelectValue placeholder="Semua Periode" />
                        </SelectTrigger>
                        <SelectContent>
                            {periodOptions.map((option) => (
                                <SelectItem
                                    key={option.value}
                                    value={option.value}
                                >
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </CardContent>
        </Card>
    );
}
