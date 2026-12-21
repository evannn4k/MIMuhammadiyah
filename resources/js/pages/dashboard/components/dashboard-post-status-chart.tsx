import { Cell, Pie, PieChart } from 'recharts';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from '@/components/ui/chart';
import type { DashboardPostStatus } from '@/types/dashboard';

const chartConfig = {
    draft: {
        label: 'Draft',
        color: 'var(--chart-4)',
    },
    published: {
        label: 'Terbit',
        color: 'var(--chart-2)',
    },
    archived: {
        label: 'Arsip',
        color: 'var(--chart-3)',
    },
} satisfies ChartConfig;

interface DashboardPostStatusChartProps {
    data: DashboardPostStatus[];
}

export default function DashboardPostStatusChart({
    data,
}: DashboardPostStatusChartProps) {
    const hasData = data.some((item) => item.total > 0);

    return (
        <Card className="min-w-0 bg-muted/50">
            <CardHeader>
                <CardTitle>Status Berita</CardTitle>
                <CardDescription>Komposisi seluruh berita</CardDescription>
            </CardHeader>
            <CardContent className="min-w-0">
                {hasData ? (
                    <ChartContainer
                        config={chartConfig}
                        className="mx-auto aspect-square h-56 w-full"
                    >
                        <PieChart>
                            <ChartTooltip
                                cursor={false}
                                content={
                                    <ChartTooltipContent
                                        nameKey="status"
                                        hideIndicator
                                    />
                                }
                            />
                            <Pie
                                data={data}
                                dataKey="total"
                                nameKey="status"
                                innerRadius={55}
                                outerRadius={80}
                                strokeWidth={4}
                            >
                                {data.map((item) => (
                                    <Cell
                                        key={item.status}
                                        fill={`var(--color-${item.status})`}
                                    />
                                ))}
                            </Pie>
                            <ChartLegend
                                content={
                                    <ChartLegendContent nameKey="status" />
                                }
                            />
                        </PieChart>
                    </ChartContainer>
                ) : (
                    <p className="py-16 text-center text-sm text-muted-foreground">
                        Belum ada berita.
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
