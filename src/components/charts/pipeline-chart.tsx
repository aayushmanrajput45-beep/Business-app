"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"

interface PipelineChartProps {
  data: { stage: string; count: number; value: number }[]
}

const COLORS = [
  "hsl(221.2 83.2% 53.3%)",
  "hsl(221.2 83.2% 63.3%)",
  "hsl(221.2 83.2% 73.3%)",
  "hsl(221.2 83.2% 43.3%)",
]

export function PipelineChart({ data }: PipelineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(214.3 31.8% 91.4%)" horizontal={false} />
        <XAxis type="number" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis dataKey="stage" type="category" fontSize={12} tickLine={false} axisLine={false} width={100} />
        <Tooltip
          contentStyle={{ borderRadius: "8px", border: "1px solid hsl(214.3 31.8% 91.4%)" }}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          formatter={(value: any) => [String(value), "Leads"]}
        />
        <Bar dataKey="count" radius={[0, 4, 4, 0]} name="Leads">
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
