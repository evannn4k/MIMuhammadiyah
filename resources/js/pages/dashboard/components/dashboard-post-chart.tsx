import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from '@/components/ui/chart';
import type { DashboardPostMonthly } from '@/types/dashboard';

const chartConfig = {
    total: {
        label: 'Berita terbit',
        color: 'var(--primary)',
    },
} satisfies ChartConfig;

interface DashboardPostChartProps {
    data: DashboardPostMonthly[];
}

export default function DashboardPostChart({ data }: DashboardPostChartProps) {
    return (
        <Card className="min-w-0 bg-muted/50">
            <CardHeader>
                <CardTitle>Berita Terbit per Bulan</CardTitle>
                <CardDescription>12 bulan terakhir</CardDescription>
            </CardHeader>
            <CardContent className="min-w-0">
                <ChartContainer
                    config={chartConfig}
                    className="aspect-auto h-64 w-full"
                >
                    <AreaChart
                        data={data}
                        margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="label"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                            interval="preserveStartEnd"
                        />
                        <YAxis
                            allowDecimals={false}
                            tickLine={false}
                            axisLine={false}
                            width={28}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="line" />}
                        />
                        <Area
                            dataKey="total"
                            type="natural"
                            fill="var(--color-total)"
                            fillOpacity={0.2}
                            stroke="var(--color-total)"
                            strokeWidth={2}
                        />
                    </AreaChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
