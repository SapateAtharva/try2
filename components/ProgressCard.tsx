
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Loader2 } from './icons';
import type { ProgressData } from '../types';

interface ProgressCardProps {
  progressData: ProgressData | null;
}

const ProgressCard: React.FC<ProgressCardProps> = ({ progressData }) => {
  const progressPercentage = progressData && progressData.postCount > 0
    ? Math.min(100, Math.round((progressData.progress / progressData.postCount) * 100))
    : 0;

  return (
    <Card className="col-span-1 md:col-span-3 lg:col-span-5">
      <CardHeader>
        <CardTitle>Assessment in Progress</CardTitle>
        <CardDescription>
          The system is currently gathering and analyzing mentions. This may take a few minutes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {progressData ? (
          <div className="w-full">
            <div className="flex justify-between mb-2 text-sm text-muted-foreground">
              <span className="font-medium">{progressData.step}</span>
              <span className="font-mono">{progressData.progress} / {progressData.postCount}</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2.5">
              <div
                className="bg-primary h-2.5 rounded-full transition-all duration-500 ease-in-out"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <div className="flex justify-between items-center mt-3">
              <p className="text-lg text-muted-foreground font-semibold">
                {progressPercentage}% complete
              </p>
              <p className="text-sm text-muted-foreground">
                Number of posts found: <span className="font-bold text-foreground">{progressData.postCount}</span>
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin mr-2" />
            <span>Initializing assessment...</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProgressCard;
