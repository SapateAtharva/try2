import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import type { ChannelSentimentDataPoint } from '../types';
import { TrendingUpIcon, TrendingDownIcon, UsersIcon } from './icons';

interface ChannelSentimentCardProps {
  data: ChannelSentimentDataPoint[];
}

const getScoreColor = (score: number) => {
  if (score > 5) return 'text-green-500';
  if (score < -5) return 'text-red-500';
  return 'text-slate-500';
};

const getScoreIcon = (score: number) => {
    if (score > 5) return <TrendingUpIcon className="h-5 w-5 text-green-500" />;
    if (score < -5) return <TrendingDownIcon className="h-5 w-5 text-red-500" />;
    return <UsersIcon className="h-5 w-5 text-slate-500" />;
}

const ChannelSentimentCard: React.FC<ChannelSentimentCardProps> = ({ data }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Channel Sentiment</CardTitle>
        <CardDescription>
          Avg score per channel (-10 to +10).
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[244px] overflow-y-auto pr-2 space-y-4">
          {data.length > 0 ? (
            data.map((channel) => (
              <div key={channel.name} className="flex items-center">
                <div className="mr-4">
                  {getScoreIcon(channel.score)}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm text-foreground">{channel.name}</p>
                </div>
                <div className={`font-bold text-lg ${getScoreColor(channel.score)}`}>
                  {channel.score > 0 ? `+${channel.score}` : channel.score}
                </div>
              </div>
            ))
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              No channel sentiment data available.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ChannelSentimentCard;