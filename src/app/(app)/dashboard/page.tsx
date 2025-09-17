"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { mockFisheriesData, mockOceanographicData, mockRecentSightings } from "@/lib/mock-data";
import { Activity, CalendarIcon, Fish, Thermometer, Waves } from "lucide-react";
import { format } from "date-fns";
import { useState, useEffect } from "react";
import type { DateRange } from "react-day-picker";
import { Chatbot } from "@/components/chatbot";
import type { Timestamp } from "firebase/firestore";

const oceanographicChartData = mockOceanographicData.map((d) => ({
  month: format(d.date_time.toDate(), "MMM"),
  temperature: d.temperature,
  salinity: d.salinity,
}));

const fisheriesChartData = mockFisheriesData;

function ClientFormattedDate({ date }: { date: Timestamp }) {
  const [formattedDate, setFormattedDate] = useState("");

  useEffect(() => {
    setFormattedDate(format(date.toDate(), "PPpp"));
  }, [date]);

  return <>{formattedDate}</>;
}

export default function DashboardPage() {
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(2023, 0, 1),
    to: new Date(2023, 11, 31),
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold tracking-tight">
          Unified Analytics Dashboard
        </h1>
        <div className="flex items-center gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                id="date"
                variant={"outline"}
                className="w-[260px] justify-start text-left font-normal"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date?.from ? (
                  date.to ? (
                    <>
                      {format(date.from, "LLL dd, y")} -{" "}
                      {format(date.to, "LLL dd, y")}
                    </>
                  ) : (
                    format(date.from, "LLL dd, y")
                  )
                ) : (
                  <span>Pick a date</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={date?.from}
                selected={date}
                onSelect={setDate}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
          <Select defaultValue="all">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by Data Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Data Types</SelectItem>
              <SelectItem value="oceanographic">Oceanographic</SelectItem>
              <SelectItem value="fisheries">Fisheries</SelectItem>
              <SelectItem value="molecular">Molecular</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Records</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.2M</div>
            <p className="text-xs text-muted-foreground">+5.2% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Temperature</CardTitle>
            <Thermometer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">17.2°C</div>
            <p className="text-xs text-muted-foreground">+0.5°C from last year</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unique Species</CardTitle>
            <Fish className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,832</div>
            <p className="text-xs text-muted-foreground">+21 new species identified</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Salinity</CardTitle>
            <Waves className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">34.9 PSU</div>
            <p className="text-xs text-muted-foreground">Stable trend</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 grid gap-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
            <CardHeader>
                <CardTitle>Oceanographic Trends</CardTitle>
                <CardDescription>Monthly average temperature and salinity.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={{}} className="h-[300px] w-full">
                <LineChart data={oceanographicChartData}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis yAxisId="left" orientation="left" stroke="hsl(var(--chart-1))" />
                    <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--chart-2))" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Line yAxisId="left" dataKey="temperature" type="monotone" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={false} name="Temperature (°C)"/>
                    <Line yAxisId="right" dataKey="salinity" type="monotone" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} name="Salinity (PSU)" />
                </LineChart>
                </ChartContainer>
            </CardContent>
            </Card>
            <Card>
            <CardHeader>
                <CardTitle>Fisheries Abundance</CardTitle>
                <CardDescription>Total abundance by common species.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={{}} className="h-[300px] w-full">
                <BarChart data={fisheriesChartData} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid horizontal={false} />
                    <YAxis dataKey="common_name" type="category" tickLine={false} axisLine={false} tickMargin={8} width={120} />
                    <XAxis type="number" hide />
                    <Tooltip cursor={{fill: 'hsl(var(--muted))'}} content={<ChartTooltipContent hideLabel />} />
                    <Bar dataKey="abundance" fill="hsl(var(--chart-1))" radius={4} />
                </BarChart>
                </ChartContainer>
            </CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader>
            <CardTitle>Recent Sightings</CardTitle>
            <CardDescription>
                Latest fisheries data records from the field.
            </CardDescription>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Common Name</TableHead>
                    <TableHead>Species Name</TableHead>
                    <TableHead className="text-right">Abundance</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Date &amp; Time</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {mockRecentSightings.map((sighting) => (
                    <TableRow key={sighting.record_id}>
                    <TableCell className="font-medium">{sighting.common_name}</TableCell>
                    <TableCell className="text-muted-foreground">{sighting.species_name}</TableCell>
                    <TableCell className="text-right">{sighting.abundance}</TableCell>
                    <TableCell>{`${sighting.location.latitude.toFixed(4)}, ${sighting.location.longitude.toFixed(4)}`}</TableCell>
                    <TableCell>
                        <ClientFormattedDate date={sighting.date_time} />
                    </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </CardContent>
        </Card>
        </div>
        <Chatbot />
      </div>
    </div>
  );
}
