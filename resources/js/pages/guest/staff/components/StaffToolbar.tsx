import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface StaffToolbarProps {
    query: Record<string, any>;
    updateQuery: (params: Record<string, any>) => void;
}

const staffTypes = [
    { value: "all", label: "Semua Tipe" },
    { value: "leadership", label: "Pimpinan" },
    { value: "teacher", label: "Guru" },
    { value: "staff", label: "Tenaga Kependidikan" },
];

export default function StaffToolbar({
    query,
    updateQuery,
}: StaffToolbarProps) {
    return (
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-end">
            <Select
                value={query.type || "all"}
                onValueChange={(value) =>
                    updateQuery({
                        type: value === "all" ? undefined : value,
                        page: 1,
                    })
                }
            >
                <SelectTrigger className="w-full md:w-[220px]">
                    <SelectValue placeholder="Pilih Tipe" />
                </SelectTrigger>
                <SelectContent>
                    {staffTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                            {type.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
