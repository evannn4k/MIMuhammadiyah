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

interface FacilityToolbarProps {
    query: Record<string, any>;
    updateQuery: (params: Record<string, any>) => void;
}

const conditions = [
    { value: "all", label: "Semua Kondisi" },
    { value: "baik", label: "Baik" },
    { value: "cukup", label: "Cukup" },
    { value: "perlu_perbaikan", label: "Perlu Perbaikan" },
];

export default function FacilityToolbar({
    query,
    updateQuery,
}: FacilityToolbarProps) {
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
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <InputGroup className="md:max-w-sm">
                <InputGroupAddon align="inline-start">
                    <Search className="size-4 text-muted-foreground" />
                </InputGroupAddon>
                <InputGroupInput
                    placeholder="Cari fasilitas..."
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
                value={query.condition || "all"}
                onValueChange={(value) =>
                    updateQuery({
                        condition: value === "all" ? undefined : value,
                        page: 1,
                    })
                }
            >
                <SelectTrigger className="w-full md:w-[200px]">
                    <SelectValue placeholder="Pilih Kondisi" />
                </SelectTrigger>
                <SelectContent>
                    {conditions.map((condition) => (
                        <SelectItem
                            key={condition.value}
                            value={condition.value}
                        >
                            {condition.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
