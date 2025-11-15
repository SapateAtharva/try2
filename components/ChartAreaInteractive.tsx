
import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import type { TimeSeriesDataPoint } from '../types';
import { SENTIMENT_COLORS } from '../constants';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Loader2 } from './icons';

interface ChartAreaInteractiveProps {
  data: TimeSeriesDataPoint[];
}

const ChartAreaInteractive: React.FC<ChartAreaInteractiveProps> = ({ data }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sentiment Over Time</CardTitle>
        <CardDescription>
          Daily trend of positive, neutral, and negative posts.
        </CardDescription>
      </CardHeader>
      <CardContent className="h-[400px] pl-2 pr-6">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPositive" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={SENTIMENT_COLORS.positive} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={SENTIMENT_COLORS.positive} stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorNegative" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={SENTIMENT_COLORS.negative} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={SENTIMENT_COLORS.negative} stopOpacity={0}/>
                </linearGradient>
                 <linearGradient id="colorNeutral" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={SENTIMENT_COLORS.neutral} stopOpacity={0.7}/>
                  <stop offset="95%" stopColor={SENTIMENT_COLORS.neutral} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="date"
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                tickLine={{ stroke: 'hsl(var(--muted-foreground))' }}
                tickFormatter={(str) => {
                    // The date string is in 'YYYY-MM-DD' format from the server (UTC).
                    // Parsing it directly with `new Date()` can lead to timezone issues
                    // where it might be interpreted as the previous day in local time.
                    // By splitting and using Date.UTC, we treat it consistently.
                    const [year, month, day] = str.split('-').map(Number);
                    const date = new Date(Date.UTC(year, month - 1, day));
                    return date.toLocaleDateString(undefined, { 
                      month: 'short', 
                      day: 'numeric',
                      timeZone: 'UTC' // Explicitly use UTC to prevent local conversion
                    });
                }}
              />
              <YAxis
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                tickLine={{ stroke: 'hsl(var(--muted-foreground))' }}
                allowDecimals={false}
              />
              <Tooltip
                cursor={{ fill: 'hsla(var(--accent))' }}
                contentStyle={{
                  backgroundColor: 'hsl(var(--popover))',
                  borderColor: 'hsl(var(--border))',
                  borderRadius: 'var(--radius)',
                  color: 'hsl(var(--popover-foreground))',
                }}
              />
              <Area type="monotone" dataKey="positive" stroke={SENTIMENT_COLORS.positive} fillOpacity={1} fill="url(#colorPositive)" />
              <Area type="monotone" dataKey="negative" stroke={SENTIMENT_COLORS.negative} fillOpacity={1} fill="url(#colorNegative)" />
              <Area type="monotone" dataKey="neutral" stroke={SENTIMENT_COLORS.neutral} fillOpacity={1} fill="url(#colorNeutral)" />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-muted-foreground">
             <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ChartAreaInteractive;
