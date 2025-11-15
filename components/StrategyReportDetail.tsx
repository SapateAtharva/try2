import React from 'react';
import type { StrategyData } from '../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { BookTextIcon, TargetIcon, MegaphoneIcon, XIcon } from './icons';
import Button from './ui/button';

interface StrategyReportDetailProps {
  report: StrategyData;
  onClose: () => void;
}

const StrategyReportDetail: React.FC<StrategyReportDetailProps> = ({ report, onClose }) => {
  const getToneColor = (tone?: string) => {
    switch (tone?.toLowerCase()) {
      case 'favourable':
        return 'text-green-600 bg-green-100';
      case 'unfavourable':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-slate-600 bg-slate-100';
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-secondary rounded-lg border shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <Button 
          onClick={onClose}
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 rounded-full z-10"
          aria-label="Close"
        >
          <XIcon className="h-5 w-5" />
        </Button>

        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold text-foreground">{report.headline}</h2>
          <div className="flex items-center gap-4 mt-2">
            <p className="text-sm text-muted-foreground">
              High-level summary for {report.person} as of {report.timestamp ? new Date(report.timestamp.toDate()).toLocaleDateString() : 'N/A'}
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">Overall Tone:</span>
              <span className={`px-2.5 py-0.5 rounded-full text-sm font-semibold ${getToneColor(report.overall_tone)}`}>
                {report.overall_tone}
              </span>
            </div>
          </div>
        </div>

        <div className="p-6 overflow-y-auto bg-background/80 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <BookTextIcon className="h-5 w-5 text-primary" />
                  Press Release Analysis
                </CardTitle>
                <CardDescription>Generated summary of recent coverage.</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {report.press_release_text}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <TargetIcon className="h-5 w-5 text-primary" />
                  Recommended Strategy
                </CardTitle>
                <CardDescription>Actionable steps to manage reputation.</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {report.recommended_strategy}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <MegaphoneIcon className="h-5 w-5 text-primary" />
                  Statement for Release
                </CardTitle>
                <CardDescription>A prepared public statement.</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {report.statement_for_release}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrategyReportDetail;