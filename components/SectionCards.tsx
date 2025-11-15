import React from 'react';
import type { ReputationData, ProgressData } from '../types';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { UsersIcon, TrendingUpIcon, TrendingDownIcon, SmileIcon, MessageSquareIcon, Loader2, CheckCircleIcon } from './icons';

interface SectionCardsProps {
  data: ReputationData[];
  isLoading: boolean;
  progressData: ProgressData | null;
}

const SectionCards: React.FC<SectionCardsProps> = ({ data, isLoading, progressData }) => {
  const totalPosts = data.length;
  
  const positivePosts = data.filter(p => p.sentiment?.toLowerCase() === 'positive').length;
  const neutralPosts = data.filter(p => p.sentiment?.toLowerCase() === 'neutral').length;
  const negativePosts = data.filter(p => p.sentiment?.toLowerCase() === 'negative').length;
  
  const positivePercentage = totalPosts > 0 ? ((positivePosts / totalPosts) * 100).toFixed(1) : 0;
  const neutralPercentage = totalPosts > 0 ? ((neutralPosts / totalPosts) * 100).toFixed(1) : 0;
  const negativePercentage = totalPosts > 0 ? ((negativePosts / totalPosts) * 100).toFixed(1) : 0;

  const rankCounts = data.reduce((acc, post) => {
    const rank = post.rank?.toLowerCase() || 'unknown';
    if (rank !== 'unknown') {
      acc[rank] = (acc[rank] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);

  const mostCommonRank = Object.keys(rankCounts).sort((a, b) => rankCounts[b] - rankCounts[a])[0] || 'N/A';
  
  const metrics: any[] = [
    { title: 'Total Mentions', value: totalPosts.toLocaleString(), icon: UsersIcon },
    { title: 'Positive Sentiment', value: `${positivePercentage}%`, icon: TrendingUpIcon },
    { title: 'Neutral Sentiment', value: `${neutralPercentage}%`, icon: MessageSquareIcon },
    { title: 'Negative Sentiment', value: `${negativePercentage}%`, icon: TrendingDownIcon },
    { title: 'Top Rank', value: mostCommonRank.charAt(0).toUpperCase() + mostCommonRank.slice(1), icon: SmileIcon },
  ];

  if (progressData && progressData.postCount > 0) {
    const processedCount = data.length;
    const totalToProcess = progressData.postCount;
    const isComplete = !isLoading;

    metrics.splice(4, 0, {
      title: 'Posts Processed',
      icon: isComplete ? CheckCircleIcon : Loader2,
      isProgress: true,
      isComplete: isComplete,
      processed: Math.min(processedCount, totalToProcess),
      total: totalToProcess,
    });
  }

  const gridColsClass = metrics.length === 6 ? 'lg:grid-cols-6' : 'lg:grid-cols-5';

  return (
    <div className={`grid gap-4 md:grid-cols-3 ${gridColsClass}`}>
      {metrics.map((metric, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
            <metric.icon className={`h-4 w-4 text-muted-foreground ${metric.isProgress && !metric.isComplete ? 'animate-spin' : ''}`} />
          </CardHeader>
          <CardContent>
            {metric.isProgress ? (
              <div>
                <div className="text-2xl font-bold">{`${metric.processed.toLocaleString()} / ${metric.total.toLocaleString()}`}</div>
                <div className="w-full bg-muted rounded-full h-1.5 mt-2">
                  <div
                    className={`${metric.isComplete ? 'bg-green-500' : 'bg-primary'} h-1.5 rounded-full transition-all duration-300`}
                    style={{ width: `${(metric.processed / metric.total) * 100}%` }}
                  ></div>
                </div>
              </div>
            ) : (
              <div className="text-2xl font-bold">{metric.value}</div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default SectionCards;