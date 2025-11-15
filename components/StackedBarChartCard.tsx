import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { CATEGORY_COLORS } from "../constants";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Loader2 } from "./icons";
import type { SentimentRankDataPoint } from "../services/dataProcessor";

interface StackedBarChartCardProps {
  data: SentimentRankDataPoint[];
  ranks: string[];
}

const StackedBarChartCard: React.FC<StackedBarChartCardProps> = ({ data, ranks }) => {
  if (!data) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Rank by Sentiment</CardTitle>
          <CardDescription>
            How ranks are expressed within each sentiment.
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[300px] flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Rank by Sentiment</CardTitle>
        <CardDescription>
          How ranks are expressed within each sentiment.
        </CardDescription>
      </CardHeader>
      <CardContent className="h-[300px]">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 10, bottom: 25 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                type="number"
                tick={{ fill: "hsl(var(--muted-foreground))" }}
                tickLine={{ stroke: "hsl(var(--muted-foreground))" }}
                allowDecimals={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={70}
                tick={{ fill: "hsl(var(--muted-foreground))" }}
                tickLine={{ stroke: "hsl(var(--muted-foreground))" }}
              />
              <Tooltip
                cursor={{ fill: "hsla(var(--accent))" }}
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  borderColor: "hsl(var(--border))",
                  borderRadius: "var(--radius)",
                  color: "hsl(var(--popover-foreground))",
                }}
              />
              <Legend
                iconType="circle"
                wrapperStyle={{
                  position: "relative",
                  marginTop: "20px",
                  color: "hsl(var(--foreground))",
                  fontSize: '12px'
                }}
              />
              {ranks.map((rank, index) => (
                <Bar
                  key={rank}
                  dataKey={rank}
                  stackId="a"
                  fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]}
                  name={rank.charAt(0).toUpperCase() + rank.slice(1)}
                  radius={index === ranks.length - 1 ? [0, 6, 6, 0] : [0, 0, 0, 0]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-muted-foreground">
            No rank distribution data available
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default StackedBarChartCard;