import { Button } from "@/components/ui/button";

interface StaffToolbarProps {
    query: Record<string, any>;
    updateQuery: (
        params: Record<string, any>,
        options?: Record<string, any>,
    ) => void;
}

const typeOptions = [
    { value: "all", label: "Semua" },
    { value: "leadership", label: "Pimpinan" },
    { value: "teacher", label: "Guru" },
    { value: "staff", label: "Staff" },
];

export default function StaffToolbar({
    query,
    updateQuery,
}: StaffToolbarProps) {
    const handleFilterChange = (key: string, value: string) => {
        const params = {
            ...query,
            [key]: value === "all" ? undefined : value,
            staff_page: 1,
        };
        updateQuery(params, { reset: ["staffs", "staffPagination"] });
    };

    const activeType = query.type ?? "all";

    return (
        <div className="flex flex-col justify-center gap-3 lg:flex-row lg:items-center py-6 mb-6">
            <div className="flex flex-wrap items-center gap-2">
                <div className="flex flex-wrap items-center gap-2">
                    {typeOptions.map((opt) => {
                        const isActive = activeType === opt.value;
                        return (
                            <Button
                                key={opt.value}
                                type="button"
                                className="rounded-full"
                                variant={isActive ? "default" : "outline"}
                                onClick={() =>
                                    handleFilterChange("type", opt.value)
                                }
                            >
                                {opt.label}
                            </Button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
