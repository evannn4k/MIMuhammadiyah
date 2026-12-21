import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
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
import type { DashboardAchievementLevel } from '@/types/dashboard';

const chartConfig = {
    total: {
        label: 'Prestasi terbit',
        color: 'var(--primary)',
    },
} satisfies ChartConfig;

interface DashboardAchievementChartProps {
    data: DashboardAchievementLevel[];
}

export default function DashboardAchievementChart({
    data,
}: DashboardAchievementChartProps) {
    return (
        <Card className="min-w-0 bg-muted/50">
            <CardHeader>
                <CardTitle>Prestasi per Tingkat</CardTitle>
                <CardDescription>
                    Jumlah prestasi terbit dari tingkat sekolah hingga
                    internasional
                </CardDescription>
            </CardHeader>
            <CardContent className="min-w-0">
                <ChartContainer
                    config={chartConfig}
                    className="aspect-auto h-72 w-full"
                >
                    <BarChart
                        data={data}
                        layout="vertical"
                        margin={{ top: 4, right: 16, left: 0, bottom: 0 }}
                    >
                        <CartesianGrid horizontal={false} />
                        <XAxis
                            type="number"
                            allowDecimals={false}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            type="category"
                            dataKey="level"
                            tickLine={false}
                            axisLine={false}
                            width={110}
                            tickMargin={4}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent hideIndicator />}
                        />
                        <Bar
                            dataKey="total"
                            fill="var(--color-total)"
                            radius={4}
                        />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
