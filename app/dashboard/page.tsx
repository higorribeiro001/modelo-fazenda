"use client"

import { Base } from "@/components/layout";
import { ChartConfig, ChartContainer } from "@/components/ui/chart";
import { Calendar, ChartNoAxesCombined, TagIcon, Warehouse, Weight } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

const chartData = [
  { month: "Out", weight: 186 },
  { month: "Nov", weight: 305 },
  { month: "Dez", weight: 237 },
  { month: "Jan", weight: 73 },
  { month: "Fev", weight: 209 },
  { month: "Mar", weight: 214 },
]
const chartConfig = {
  weight: {
    label: "Peso",
    color: "#2563eb",
  }
} satisfies ChartConfig

export default function Dashboard() {
  const dash = {
    cards1: [
        {
            id: 1,
            name: "Fazendas",
            icon: <Warehouse size={16} />,
            relation: null,
            titleRelation: "3 Proprietário(s)",
            value: 10,
            un: null
        },
        {
            id: 2,
            name: "Brincos",
            icon: <TagIcon size={16} />,
            relation: null,
            titleRelation: "10 Fazenda(s)",
            value: 1000,
            un: null
        },
        {
            id: 1,
            name: "Maior Pesagem",
            icon: <Weight size={16} />,
            relation: "São Fulano",
            titleRelation: "Fazenda",
            value: 100,
            un: "Kg"
        },
    ],
  };

  return (
    <Base title="DASHBOARD" icon={<ChartNoAxesCombined size={22} />}>
      <div className="flex flex-col lg:flex-row lg:items-center w-full max-w-full py-4 h-full gap-4">
          <div className="flex flex-col lg:w-1/3 w-full gap-4">
            {dash.cards1.map((value, index) => (
              <div key={index} className="flex-1 justify-start p-4 px-6 py-6 rounded-md shadow-sm bg-background-secondary items-center gap-2">
                <div className="flex flex-row items-center gap-2">
                  {value.icon}
                  <h2 className="font-medium text-[18px] uppercase">{value.name}</h2>
                </div>
                <span className="font-medium text-[45px]">{value.value}{value.un}</span>
                <div className="flex flex-row items-baseline gap-2">
                  <span className="font-medium text-[18px] uppercase">{value.titleRelation}</span>
                  <span className="font-medium text-[18px] uppercase">{value.relation}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col p-4 rounded-md shadow-sm w-full lg:h-full md:h-full bg-background-secondary gap-2">
            <div className="flex flex-row justify-start items-center gap-2 px-6 py-2">
              <Calendar size={16} />
              <h2 className="font-medium text-[18px] text-left uppercase">Peso/Mês</h2>
            </div>
            <ChartContainer config={chartConfig} className="w-full h-full">
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                <YAxis
                  dataKey="weight"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <Bar dataKey="weight" fill="var(--color-weight)" radius={4} />
              </BarChart>
            </ChartContainer>
          </div>
      </div>
    </Base>
  );
}
