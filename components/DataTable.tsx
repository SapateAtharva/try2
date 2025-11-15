
import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import type { ReputationData } from '../types';
import { SENTIMENT_COLORS } from '../constants';

interface DataTableProps {
  data: ReputationData[];
}

const capitalize = (s?: string): string => {
  if (!s) return 'N/A';
  return s.charAt(0).toUpperCase() + s.slice(1);
};

const DataTable: React.FC<DataTableProps> = ({ data }) => {
  const getSentimentColor = (sentiment?: string) => {
    if (!sentiment) return 'text-gray-500';
    return SENTIMENT_COLORS[sentiment.toLowerCase() as keyof typeof SENTIMENT_COLORS] || 'text-gray-500';
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Media Mentions</CardTitle>
        <CardDescription>
          Detailed breakdown of individual media mentions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[420px] overflow-y-auto relative border rounded-md">
          <Table>
            <TableHeader className="sticky top-0 bg-secondary">
              <TableRow>
                <TableHead className="w-[150px]">Domain</TableHead>
                <TableHead>Sentiment</TableHead>
                <TableHead>Reasoning</TableHead>
                <TableHead className="text-right">Impact</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.length > 0 ? (
                data.map((post) => (
                  <TableRow key={post.id}>
                    <TableCell className="font-medium align-top">
                      <a href={post.source} target="_blank" rel="noopener noreferrer" className="hover:underline text-primary">
                        {post.domain}
                      </a>
                    </TableCell>
                    <TableCell className="align-top">
                      <span style={{ color: getSentimentColor(post.sentiment) }} className="font-semibold">
                        {capitalize(post.sentiment)}
                      </span>
                    </TableCell>
                     <TableCell className="align-top text-muted-foreground text-sm max-w-[400px] truncate">
                      {post.reasoning || 'N/A'}
                    </TableCell>
                    <TableCell className="align-top text-right font-bold">
                      {post.impact_score}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No mentions to display.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default DataTable;
