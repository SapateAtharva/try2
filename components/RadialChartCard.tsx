import React from "react";
import { RadialBarChart, RadialBar, Legend, Tooltip, ResponsiveContainer } from "recharts";
import type { SentimentDataPoint } from "../types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Loader2 } from "./icons";

interface RadialChartCardProps {
  data: SentimentDataPoint[];
}

const RadialChartCard: React.FC<RadialChartCardProps> = ({ data }) => {
  if (!data.length) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Sentiment Distribution</CardTitle>
          <CardDescription>Overall sentiment breakdown</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px] flex items-center justify-center text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin text-primary mr-2" />
          Loading...
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sentiment Distribution</CardTitle>
        <CardDescription>Overall sentiment breakdown</CardDescription>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart 
            innerRadius="50%" 
            outerRadius="100%" 
            data={data} 
            startAngle={90} 
            endAngle={-270}
            barSize={12}
          >
            <RadialBar
              background
              dataKey='value'
              cornerRadius={10}
            />
             <Legend 
              iconSize={10} 
              layout="vertical" 
              verticalAlign="middle" 
              align="right"
              wrapperStyle={{ fontSize: '14px' }}
            />
            <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  borderColor: "hsl(var(--border))",
                  borderRadius: "var(--radius)",
                  color: "hsl(var(--popover-foreground))",
                }}
            />
          </RadialBarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default RadialChartCard;