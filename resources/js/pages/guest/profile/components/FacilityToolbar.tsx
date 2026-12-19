import { Button } from "@/components/ui/button";

interface FacilityToolbarProps {
    query: Record<string, any>;
    updateQuery: (
        params: Record<string, any>,
        options?: Record<string, any>,
    ) => void;
}

const conditionOptions = [
    { value: "all", label: "Semua" },
    { value: "baik", label: "Baik" },
    { value: "cukup", label: "Cukup" },
    { value: "perlu_perbaikan", label: "Perlu Perbaikan" },
];

export default function FacilityToolbar({
    query,
    updateQuery,
}: FacilityToolbarProps) {
    const handleFilterChange = (value: string) => {
        updateQuery(
            {
                condition: value === "all" ? undefined : value,
                facility_page: 1,
            },
            { reset: ["facilities", "facilityPagination"] },
        );
    };

    const activeCondition = query.condition ?? "all";

    return (
        <div className="flex flex-col justify-center gap-3 lg:flex-row lg:items-center my-6">
            <div className="flex flex-wrap items-center gap-2">
                {conditionOptions.map((opt) => (
                    <Button
                        key={opt.value}
                        type="button"
                        className="rounded-full"
                        variant={
                            activeCondition === opt.value ? "default" : "outline"
                        }
                        onClick={() => handleFilterChange(opt.value)}
                    >
                        {opt.label}
                    </Button>
                ))}
            </div>
        </div>
    );
}
