import { useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from '@/components/ui/input-group';

interface UserToolbarProps {
    query: Record<string, any>;
    updateQuery: (params: Record<string, any>) => void;
    onCreate: () => void;
}

export default function UserToolbar({
    query,
    updateQuery,
    onCreate,
}: UserToolbarProps) {
    const [search, setSearch] = useState(query.search ?? '');

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateQuery({ search: search || undefined, page: 1 });
    };

    return (
        <Card className="bg-muted/50 p-4">
            <CardContent className="flex flex-col gap-3 p-0 md:flex-row md:items-center md:justify-between">
                <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
                    <div className="w-full sm:max-w-xs">
                        <InputGroup className="max-w-xs">
                            <InputGroupAddon align="inline-start">
                                <button type="submit" className="text-muted-foreground hover:text-foreground">
                                    <Search className="size-4" />
                                </button>
                            </InputGroupAddon>
                            <InputGroupInput
                                type="search"
                                name="search"
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                                placeholder="Cari nama atau email..."
                            />
                            {search && (
                                <InputGroupAddon align="inline-end">
                                    <button
                                        type="button"
                                        className="text-muted-foreground transition-colors hover:text-foreground"
                                        onClick={() => setSearch('')}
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
                        value={query.status ?? 'all'}
                        onValueChange={(value) =>
                            updateQuery({
                                status: value === 'all' ? undefined : value,
                                page: 1,
                            })
                        }
                    >
                        <SelectTrigger id="user-status-filter" className="w-36">
                            <SelectValue placeholder="Semua status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua</SelectItem>
                            <SelectItem value="active">Aktif</SelectItem>
                            <SelectItem value="inactive">Nonaktif</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </CardContent>
        </Card>
    );
}