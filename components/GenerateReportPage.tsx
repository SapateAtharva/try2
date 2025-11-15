import React from 'react';
import type { ReputationData, StrategyData } from '../types';
import PressReleaseGeneratorCard from './PressReleaseGeneratorCard';
import VideoPressReleaseGeneratorCard from './VideoPressReleaseGeneratorCard';

interface GenerateReportPageProps {
  reputationData: ReputationData[];
  strategyData: StrategyData[];
}

const GenerateReportPage: React.FC<GenerateReportPageProps> = ({ reputationData, strategyData }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PressReleaseGeneratorCard reputationData={reputationData} strategyData={strategyData} />
        <VideoPressReleaseGeneratorCard reputationData={reputationData} strategyData={strategyData} />
      </div>
    </div>
  );
};

export default GenerateReportPage;
