import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
    } from "recharts";

const data = [
    { day: 1, uptime: 99.9 },
    { day: 2, uptime: 100 },
    { day: 3, uptime: 99.7 },
    { day: 4, uptime: 99.8 },
    { day: 5, uptime: 100 },
    { day: 6, uptime: 99.5 },
    { day: 7, uptime: 99.9 },
    { day: 8, uptime: 100 },
    { day: 9, uptime: 99.8 },
    { day: 10, uptime: 100 }
];

export default function DowntimeChart() {
    return (
        <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />

            <XAxis dataKey="day" />

            <YAxis
            domain={[95, 100]}
            tickFormatter={(v) => `${v}%`}
            />

            <Tooltip formatter={(v) => `${v}%`} />

            <Area
            type="monotone"
            dataKey="uptime"
            stroke="#22c55e"
            strokeWidth={2}
            dot={false}
            />
        </AreaChart>
        </ResponsiveContainer>
    );
}