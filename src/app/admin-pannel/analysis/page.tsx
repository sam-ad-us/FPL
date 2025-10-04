
'use client';

import { Bar, BarChart, CartesianGrid, XAxis, Pie, PieChart, Cell, Line, LineChart, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
    ChartContainer,
    ChartTooltipContent,
  } from "@/components/ui/chart"

const teamRegistrationData = [
  { month: 'January', teams: 4 },
  { month: 'February', teams: 3 },
  { month: 'March', teams: 5 },
  { month: 'April', teams: 7 },
  { month: 'May', teams: 2 },
  { month: 'June', teams: 10 },
];

const playerRolesData = [
  { name: 'Batsman', value: 400 },
  { name: 'Bowler', value: 300 },
  { name: 'All-rounder', value: 200 },
  { name: 'Wicketkeeper', value: 100 },
];

const trafficData = [
    { date: '2024-01-01', visitors: 400 },
    { date: '2024-02-01', visitors: 600 },
    { date: '2024-03-01', visitors: 500 },
    { date: '2024-04-01', visitors: 800 },
    { date: '2024-05-01', visitors: 700 },
    { date: '2024-06-01', visitors: 900 },
  ];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export default function AnalysisPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <h1 className="text-2xl font-bold">Analysis</h1>
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Team Registrations per Month</CardTitle>
            <CardDescription>
              A look at how many teams have registered over time.
            </CardDescription>
          </CardHeader>
          <CardContent>
          <ChartContainer config={{}} className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={teamRegistrationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <Tooltip content={<ChartTooltipContent />} />
                <Legend />
                <Bar dataKey="teams" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Player Role Distribution</CardTitle>
            <CardDescription>
              The breakdown of player roles across the league.
            </CardDescription>
          </CardHeader>
          <CardContent>
          <ChartContainer config={{}} className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={playerRolesData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                        {playerRolesData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip content={<ChartTooltipContent />} />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Website Traffic</CardTitle>
            <CardDescription>Monthly unique visitors.</CardDescription>
          </CardHeader>
          <CardContent>
          <ChartContainer config={{}} className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trafficData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <Tooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Line type="monotone" dataKey="visitors" stroke="hsl(var(--primary))" activeDot={{ r: 8 }} />
                </LineChart>
            </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
