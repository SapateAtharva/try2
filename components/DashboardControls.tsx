import React from 'react';
import Select from './ui/select';
import Label from './ui/label';
import { Card, CardContent } from './ui/card';

interface DashboardControlsProps {
  sentimentFilter: string;
  onSentimentFilterChange: (value: string) => void;
}

const DashboardControls: React.FC<DashboardControlsProps> = ({
  sentimentFilter,
  onSentimentFilterChange,
}) => {
  return (
    <Card>
        <CardContent className="p-4">
             <div className="flex items-center gap-4">
                <div className="flex flex-col space-y-1.5 w-full max-w-xs">
                <Label htmlFor="sentiment-filter">Filter by Sentiment</Label>
                <Select
                    id="sentiment-filter"
                    value={sentimentFilter}
                    onChange={(e) => onSentimentFilterChange(e.target.value)}
                >
                    <option value="all">All Sentiments</option>
                    <option value="positive">Positive</option>
                    <option value="neutral">Neutral</option>
                    <option value="negative">Negative</option>
                </Select>
                </div>
            </div>
        </CardContent>
    </Card>
  );
};

export default DashboardControls;