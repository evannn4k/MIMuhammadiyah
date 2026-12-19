import { useState } from "react";
import { Search } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "@/components/ui/input-group";
import type { ContactMessageFilters } from "@/types/contact-message";

const statusOptions = [
    { value: "all", label: "Semua" },
    { value: "new", label: "Belum Dibaca" },
    { value: "read", label: "Sudah Dibaca" },
];

interface ContactMessageToolbarProps {
    query: ContactMessageFilters;
    updateQuery: (params: Record<string, any>) => void;
}

export default function ContactMessageToolbar({
    query,
    updateQuery,
}: ContactMessageToolbarProps) {
    const [searchValue, setSearchValue] = useState(query.search ?? "");

    const handleSearchChange = (value: string) => {
        setSearchValue(value);
        setTimeout(() => {
            updateQuery({ search: value || undefined, page: 1 });
        }, 300);
    };

    const handleStatusChange = (value: string) => {
        updateQuery({ status: value === "all" ? undefined : value, page: 1 });
    };

    return (
        <div className="p-4 border-b bg-muted/50">
            <div className="flex items-center flex-col gap-4">
                <InputGroup className="max-w-xs">
                    <InputGroupAddon align="inline-start">
                        <Search className="h-4 w-4 text-muted-foreground" />
                    </InputGroupAddon>
                    <InputGroupInput
                        type="search"
                        name="search"
                        value={searchValue}
                        onChange={(e) => handleSearchChange(e.target.value)}
                        placeholder="Cari pengirim, subjek..."
                    />
                    {searchValue && (
                        <InputGroupAddon align="inline-end">
                            <button
                                type="button"
                                className="text-muted-foreground hover:text-foreground"
                                onClick={() => setSearchValue("")}
                            >
                                <Search className="h-4 w-4" />
                            </button>
                        </InputGroupAddon>
                    )}
                </InputGroup>

                <Tabs
                    value={query.status ?? "all"}
                    onValueChange={(v) => handleStatusChange(v)}
                    className="w-full"
                >
                    <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
                        {statusOptions.map((opt) => (
                            <TabsTrigger key={opt.value} value={opt.value}>
                                {opt.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>
            </div>
        </div>
    );
}
