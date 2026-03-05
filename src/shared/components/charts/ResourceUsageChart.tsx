import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend
} from "recharts";

const data = [
    { time: "00:00", cpu: 35, ram: 50, memory: 21 },
    { time: "04:00", cpu: 40, ram: 55, memory: 30 },
    { time: "08:00", cpu: 60, ram: 70, memory: 33 },
    { time: "12:00", cpu: 75, ram: 80, memory: 42 },
    { time: "16:00", cpu: 65, ram: 75, memory: 38 },
    { time: "20:00", cpu: 50, ram: 60, memory: 35 },
    { time: "23:00", cpu: 40, ram: 52, memory: 22 }
];

export default function ResourceUsageChart() {
    return (
        <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data}>

            {/* gradients */}
            <defs>
            <linearGradient id="cpuFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.35}/>
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
            </linearGradient>

            <linearGradient id="ramFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
            </linearGradient>

            <linearGradient id="memoryFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f379d8" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="#ffa8e9" stopOpacity={0}/>
            </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />

            <XAxis dataKey="time" />

            <YAxis
            domain={[0, 100]}
            tickFormatter={(v) => `${v}%`}
            />

            <Tooltip formatter={(v) => `${v}%`} />

            <Legend />

            {/* CPU */}
            <Area
            type="monotone"
            dataKey="cpu"
            stroke="#8B5CF6"
            fill="url(#cpuFill)"
            strokeWidth={2}
            dot={false}
            />

            {/* RAM */}
            <Area
            type="monotone"
            dataKey="ram"
            stroke="#6366F1"
            fill="url(#ramFill)"
            strokeWidth={2}
            dot={false}
            />

            {/* MEMORY */}
            <Area
            type="monotone"
            dataKey="memory"
            stroke="#e257bf"
            fill="url(#memoryFill)"
            strokeWidth={2}
            dot={false}
            />

        </AreaChart>
        </ResponsiveContainer>
    );
}