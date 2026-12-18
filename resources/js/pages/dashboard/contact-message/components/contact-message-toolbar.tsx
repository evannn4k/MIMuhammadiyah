import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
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
            <div className="flex items-center flex-row lg:flex-col gap-4">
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

                <Select
                    value={query.status ?? "all"}
                    onValueChange={(v) => handleStatusChange(v)}
                >
                    <SelectTrigger className="w-full max-w-xs">
                        <SelectValue placeholder="Semua Status" />
                    </SelectTrigger>
                    <SelectContent>
                        {statusOptions.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
}
