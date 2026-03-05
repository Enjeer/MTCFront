import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

// пример данных
const data = [
    { day: 1, current: 120, previous: 90 },
    { day: 2, current: 140, previous: 110 },
    { day: 3, current: 160, previous: 130 },
    { day: 4, current: 200, previous: 150 },
    { day: 5, current: 220, previous: 170 },
    { day: 6, current: 260, previous: 200 },
    { day: 7, current: 300, previous: 240 },
    { day: 8, current: 340, previous: 260 },
    { day: 9, current: 380, previous: 300 },
    { day: 10, current: 420, previous: 340 },
    { day: 11, current: 460, previous: 370 },
    { day: 12, current: 500, previous: 400 },
    { day: 13, current: 520, previous: 420 },
    { day: 14, current: 540, previous: 450 },
    { day: 15, current: 560, previous: 470 },
    { day: 16, current: 590, previous: 490 },
    { day: 17, current: 620, previous: 510 },
    { day: 18, current: 650, previous: 530 },
    { day: 19, current: 680, previous: 560 },
    { day: 20, current: 700, previous: 580 },
    { day: 21, current: 720, previous: 600 },
    { day: 22, current: 740, previous: 620 },
    { day: 23, current: 760, previous: 640 },
    { day: 24, current: 780, previous: 660 },
    { day: 25, current: 800, previous: 680 },
    { day: 26, current: 820, previous: 700 },
    { day: 27, current: 850, previous: 720 },
    { day: 28, current: 870, previous: 740 },
    { day: 29, current: 900, previous: 760 },
    { day: 30, current: 930, previous: 780 },
    { day: 31, current: 960, previous: 800 }
];

export default function UsersChart() {
    return (
        <ResponsiveContainer width="100%" height={260}>
        <AreaChart
            data={data}
            margin={{
            top: 10,
            right: 10,
            left: -10,
            bottom: 0
            }}
        >
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />

            <XAxis
            dataKey="day"
            tick={{ fontSize: 12 }}
            />

            <YAxis
            tick={{ fontSize: 12 }}
            />

            <Tooltip />

            {/* previous period */}
            <Area
            type="monotone"
            dataKey="previous"
            stroke="#9CA3AF"
            fill="#9CA3AF"
            fillOpacity={0.15}
            strokeWidth={2}
            />

            {/* current period */}
            <Area
            type="monotone"
            dataKey="current"
            stroke="#6366F1"
            fill="#6366F1"
            fillOpacity={0.2}
            strokeWidth={2}
            />

        </AreaChart>
        </ResponsiveContainer>
    );
}