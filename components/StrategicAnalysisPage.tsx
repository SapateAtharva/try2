
import React, { useMemo, useState } from 'react';
import type { StrategyData } from '../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import Button from './ui/button';
import { BookTextIcon, TrendingUpIcon, TrendingDownIcon } from './icons';
import StrategyReportDetail from './StrategyReportDetail';

interface StrategicAnalysisPageProps {
  strategyData: StrategyData[];
}

const StrategicAnalysisPage: React.FC<StrategicAnalysisPageProps> = ({ strategyData }) => {
  const [selectedReport, setSelectedReport] = useState<StrategyData | null>(null);

  const metrics = useMemo(() => {
    const toneCounts = strategyData.reduce((acc, report) => {
      const tone = report.overall_tone?.toLowerCase() || 'neutral';
      acc[tone] = (acc[tone] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      totalReports: strategyData.length,
      favourable: toneCounts['favourable'] || 0,
      unfavourable: toneCounts['unfavourable'] || 0,
    };
  }, [strategyData]);

  const getToneBadgeColor = (tone?: string) => {
    switch (tone?.toLowerCase()) {
      case 'favourable':
        return 'bg-green-100 text-green-800';
      case 'unfavourable':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  if (!strategyData || strategyData.length === 0) {
    return (
      <div className="text-center py-16 px-6 bg-card rounded-lg border">
        <h2 className="text-2xl font-semibold text-card-foreground">No Strategic Reports Found</h2>
        <p className="mt-2 text-muted-foreground">
          The Firestore collection 'db2' appears to be empty or data is still loading.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        {/* Metric Cards Section */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
              <BookTextIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.totalReports}</div>
              <p className="text-xs text-muted-foreground">Historical strategic reports generated</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Favourable Tone</CardTitle>
              <TrendingUpIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.favourable}</div>
              <p className="text-xs text-muted-foreground">Reports with a positive overall tone</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Unfavourable Tone</CardTitle>
              <TrendingDownIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.unfavourable}</div>
              <p className="text-xs text-muted-foreground">Reports with a negative overall tone</p>
            </CardContent>
          </Card>
        </div>
        
        {/* Table Section */}
        <Card>
          <CardHeader>
            <CardTitle>Strategic Reports</CardTitle>
            <CardDescription>A historical log of all generated strategic reports.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border rounded-md">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[120px]">Date</TableHead>
                    <TableHead>Headline</TableHead>
                    <TableHead className="w-[150px]">Overall Tone</TableHead>
                    <TableHead className="text-right w-[100px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {strategyData.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="font-medium text-muted-foreground">
                        {report.timestamp ? new Date(report.timestamp.toDate()).toLocaleDateString() : 'N/A'}
                      </TableCell>
                      <TableCell className="font-semibold">{report.headline}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getToneBadgeColor(report.overall_tone)}`}>
                          {report.overall_tone}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm" onClick={() => setSelectedReport(report)}>
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {selectedReport && (
        <StrategyReportDetail 
          report={selectedReport} 
          onClose={() => setSelectedReport(null)} 
        />
      )}
    </>
  );
};

export default StrategicAnalysisPage;