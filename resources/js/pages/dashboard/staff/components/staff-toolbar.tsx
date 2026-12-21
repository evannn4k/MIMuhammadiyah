"use client";

import { useState } from "react";
import { Search, ChevronDown, X } from "lucide-react";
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

interface StaffToolbarProps {
    query: Record<string, any>;
    updateQuery: (params: Record<string, any>) => void;
}

const typeOptions = [
    { value: "all", label: "Semua Tipe" },
    { value: "leadership", label: "Leadership (Pimpinan)" },
    { value: "teacher", label: "Teacher (Tenaga Pendidik)" },
    { value: "staff", label: "Staff (Tenaga Kependidikan)" },
];

const statusOptions = [
    { value: "all", label: "Semua Status" },
    { value: "active", label: "Tampil (Publik)" },
    { value: "hidden", label: "Disembunyikan" },
];

export default function StaffToolbar({
    query,
    updateQuery,
}: StaffToolbarProps) {
    const [searchValue, setSearchValue] = useState(query.search ?? "");

    const handleSearchChange = (value: string) => {
        setSearchValue(value);
        const params = { ...query, search: value || undefined, page: 1 };
        updateQuery(params);
    };

    const handleFilterChange = (key: string, value: string) => {
        const params = {
            ...query,
            [key]: value === "all" ? undefined : value,
            page: 1,
        };
        updateQuery(params);
    };

    return (
        <Card className="bg-muted/50 p-4">
            <CardContent className="space-y-4 p-0">
                <div className="flex flex-col items-stretch justify-between gap-3 lg:flex-row lg:items-center">
                    <InputGroup className="max-w-xs">
                        <InputGroupInput
                            type="search"
                            placeholder="Cari nama lengkap, NIP, atau posisi..."
                            value={searchValue}
                            onChange={(e) => handleSearchChange(e.target.value)}
                        />
                        <InputGroupAddon>
                            <Search />
                        </InputGroupAddon>
                    </InputGroup>

                    <div className="flex flex-wrap items-center gap-2">
                        <Select
                            value={query.type ?? "all"}
                            onValueChange={(v) => handleFilterChange("type", v)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Semua Tipe" />
                            </SelectTrigger>
                            <SelectContent>
                                {typeOptions.map((opt) => (
                                    <SelectItem
                                        key={opt.value}
                                        value={opt.value}
                                    >
                                        {opt.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Select
                            value={query.status ?? "all"}
                            onValueChange={(v) =>
                                handleFilterChange("status", v)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Semua Status" />
                            </SelectTrigger>
                            <SelectContent>
                                {statusOptions.map((opt) => (
                                    <SelectItem
                                        key={opt.value}
                                        value={opt.value}
                                    >
                                        {opt.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
