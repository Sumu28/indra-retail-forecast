
import * as React from "react";
import { ChartContainer } from "./chart";
import {
  Area,
  Bar,
  Line,
  Pie,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  AreaChart as RechartsAreaChart,
  BarChart as RechartsBarChart,
  LineChart as RechartsLineChart,
  Cell,
} from "recharts";

interface ChartProps {
  className?: string;
  data: Record<string, any>[];
  index: string;
  categories?: string[];
  category?: string;
  colors?: string[];
  valueFormatter?: (value: number) => string;
  yAxisWidth?: number;
  showAnimation?: boolean;
}

export const AreaChart = ({
  className,
  data,
  index,
  categories,
  colors = ["blue", "green", "orange", "purple", "cyan"],
  valueFormatter = (value) => String(value),
  yAxisWidth = 50,
  showAnimation = true,
}: ChartProps) => {
  return (
    <ChartContainer
      className={className}
      config={
        categories?.reduce((acc, category, i) => {
          return {
            ...acc,
            [category]: {
              color: colors[i % colors.length],
            },
          };
        }, {}) || {}
      }
    >
      <RechartsAreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey={index}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={0}
          tick={{ fontSize: 12 }}
        />
        <YAxis
          width={yAxisWidth}
          tickFormatter={valueFormatter}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tick={{ fontSize: 12 }}
        />
        <Tooltip
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return (
                <div className="rounded-lg border bg-background p-2 shadow-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-muted-foreground">
                        {label}
                      </span>
                    </div>
                    {payload.map((entry, index) => (
                      <div
                        key={`item-${index}`}
                        className="flex flex-col gap-1 text-right"
                      >
                        <span className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                          <span
                            className="h-3 w-3 rounded"
                            style={{ backgroundColor: entry.color }}
                          />
                          {entry.name}
                        </span>
                        <span className="font-medium">
                          {valueFormatter(entry.value as number)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            return null;
          }}
        />
        {categories?.map((category, i) => (
          <Area
            key={category}
            type="monotone"
            dataKey={category}
            fill={`var(--color-${category}, ${colors[i % colors.length]})`}
            stroke={`var(--color-${category}, ${colors[i % colors.length]})`}
            strokeWidth={2}
            activeDot={{ r: 6 }}
            isAnimationActive={showAnimation}
            animationDuration={1000}
          />
        ))}
        <Legend />
      </RechartsAreaChart>
    </ChartContainer>
  );
};

export const BarChart = ({
  className,
  data,
  index,
  categories,
  colors = ["blue", "green", "orange", "purple", "cyan"],
  valueFormatter = (value) => String(value),
  yAxisWidth = 50,
  showAnimation = true,
}: ChartProps) => {
  return (
    <ChartContainer
      className={className}
      config={
        categories?.reduce((acc, category, i) => {
          return {
            ...acc,
            [category]: {
              color: colors[i % colors.length],
            },
          };
        }, {}) || {}
      }
    >
      <RechartsBarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey={index}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={0}
          tick={{ fontSize: 12 }}
        />
        <YAxis
          width={yAxisWidth}
          tickFormatter={valueFormatter}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tick={{ fontSize: 12 }}
        />
        <Tooltip
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return (
                <div className="rounded-lg border bg-background p-2 shadow-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-muted-foreground">
                        {label}
                      </span>
                    </div>
                    {payload.map((entry, index) => (
                      <div
                        key={`item-${index}`}
                        className="flex flex-col gap-1 text-right"
                      >
                        <span className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                          <span
                            className="h-3 w-3 rounded"
                            style={{ backgroundColor: entry.color }}
                          />
                          {entry.name}
                        </span>
                        <span className="font-medium">
                          {valueFormatter(entry.value as number)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            return null;
          }}
        />
        {categories?.map((category, i) => (
          <Bar
            key={category}
            dataKey={category}
            fill={`var(--color-${category}, ${colors[i % colors.length]})`}
            radius={[4, 4, 0, 0]}
            isAnimationActive={showAnimation}
            animationDuration={1000}
          />
        ))}
        <Legend />
      </RechartsBarChart>
    </ChartContainer>
  );
};

export const LineChart = ({
  className,
  data,
  index,
  categories,
  colors = ["blue", "green", "orange", "purple", "cyan"],
  valueFormatter = (value) => String(value),
  yAxisWidth = 50,
  showAnimation = true,
}: ChartProps) => {
  return (
    <ChartContainer
      className={className}
      config={
        categories?.reduce((acc, category, i) => {
          return {
            ...acc,
            [category]: {
              color: colors[i % colors.length],
            },
          };
        }, {}) || {}
      }
    >
      <RechartsLineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey={index}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={0}
          tick={{ fontSize: 12 }}
        />
        <YAxis
          width={yAxisWidth}
          tickFormatter={valueFormatter}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tick={{ fontSize: 12 }}
        />
        <Tooltip
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return (
                <div className="rounded-lg border bg-background p-2 shadow-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-muted-foreground">
                        {label}
                      </span>
                    </div>
                    {payload.map((entry, index) => (
                      <div
                        key={`item-${index}`}
                        className="flex flex-col gap-1 text-right"
                      >
                        <span className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                          <span
                            className="h-3 w-3 rounded"
                            style={{ backgroundColor: entry.color }}
                          />
                          {entry.name}
                        </span>
                        <span className="font-medium">
                          {valueFormatter(entry.value as number)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            return null;
          }}
        />
        {categories?.map((category, i) => (
          <Line
            key={category}
            type="monotone"
            dataKey={category}
            stroke={`var(--color-${category}, ${colors[i % colors.length]})`}
            strokeWidth={2}
            dot={{ r: 4, strokeWidth: 2 }}
            activeDot={{ r: 6, strokeWidth: 2 }}
            isAnimationActive={showAnimation}
            animationDuration={1000}
          />
        ))}
        <Legend />
      </RechartsLineChart>
    </ChartContainer>
  );
};

export const PieChart = ({
  className,
  data,
  category,
  index,
  colors = ["blue", "green", "orange", "purple", "cyan"],
  valueFormatter = (value) => String(value),
  showAnimation = true,
}: ChartProps) => {
  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }: {
    cx: number;
    cy: number;
    midAngle: number;
    innerRadius: number;
    outerRadius: number;
    percent: number;
  }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <ChartContainer
      className={className}
      config={
        data.reduce((acc, item, i) => {
          return {
            ...acc,
            [item[index]]: {
              color: colors[i % colors.length],
              label: item[index],
            },
          };
        }, {}) || {}
      }
    >
      <RechartsPieChart margin={{ top: 10, right: 10, left: 10, bottom: 10 }}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={renderCustomizedLabel}
          outerRadius={80}
          fill="#8884d8"
          dataKey={category}
          nameKey={index}
          isAnimationActive={showAnimation}
          animationDuration={1000}
        >
          {data.map((entry, index) => (
            <Cell 
              key={`cell-${index}`} 
              fill={colors[index % colors.length]} 
            />
          ))}
        </Pie>
        <Tooltip
          formatter={(value, name) => [valueFormatter(value as number), name]}
        />
        <Legend />
      </RechartsPieChart>
    </ChartContainer>
  );
};
