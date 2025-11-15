
import React from 'react';
import SectionCards from "./SectionCards";
import ChartAreaInteractive from "./ChartAreaInteractive";
import RadialChartCard from "./RadialChartCard";
import BarChartCard from "./BarChartCard";
import StackedBarChartCard from "./StackedBarChartCard";
import KeywordsChartCard from "./KeywordsChartCard";
import DataTable from "./DataTable";
import DashboardControls from "./DashboardControls";
import TopDomainsCard from "./TopDomainsCard";
import TopUnfavourableDomainsCard from './TopUnfavourableDomainsCard';
import ChannelSentimentCard from "./ChannelSentimentCard";
import type { ReputationData, StrategyData, SentimentDataPoint, RankDataPoint, KeywordDataPoint, TimeSeriesDataPoint, TopDomainDataPoint, ChannelSentimentDataPoint, ProgressData } from "../types";
import type { SentimentRankDataPoint } from '../services/dataProcessor';

interface DashboardPageProps {
    isLoading: boolean;
    progressData: ProgressData | null;
    reputationData: ReputationData[];
    strategyData: StrategyData[];
    sentimentData: SentimentDataPoint[];
    rankData: RankDataPoint[];
    keywordData: KeywordDataPoint[];
    timeSeriesData: TimeSeriesDataPoint[];
    sentimentRankData: { chartData: SentimentRankDataPoint[]; ranks: string[]; };
    topPositiveDomains: TopDomainDataPoint[];
    topUnfavourableDomains: TopDomainDataPoint[];
    channelSentimentData: ChannelSentimentDataPoint[];
    sentimentFilter: string;
    onSentimentFilterChange: (value: string) => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({
    isLoading,
    progressData,
    reputationData,
    sentimentData,
    rankData,
    keywordData,
    timeSeriesData,
    sentimentRankData,
    topPositiveDomains,
    topUnfavourableDomains,
    channelSentimentData,
    sentimentFilter,
    onSentimentFilterChange,
}) => {

    const isDataLoading = isLoading || (reputationData.length === 0 && progressData !== null);
    
    if (reputationData.length === 0 && !isDataLoading) {
      return (
        <div className="text-center py-16 px-6 bg-card rounded-lg border">
          <h2 className="text-2xl font-semibold text-card-foreground">No Reputation Data Found</h2>
          <p className="mt-2 text-muted-foreground">
            The assessment is complete, but no relevant mentions were found. Start a new assessment to try again.
          </p>
        </div>
      );
    }

    return (
       <div className="flex flex-col gap-4 md:gap-6">
          <SectionCards 
            data={reputationData} 
            isLoading={isDataLoading}
            progressData={progressData}
          />
            
          <ChartAreaInteractive data={timeSeriesData} />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4 lg:gap-6">
              <RadialChartCard data={sentimentData} />
              <BarChartCard data={rankData} />
              <ChannelSentimentCard data={channelSentimentData} />
              <StackedBarChartCard data={sentimentRankData.chartData} ranks={sentimentRankData.ranks} />
          </div>

          <DashboardControls
            sentimentFilter={sentimentFilter}
            onSentimentFilterChange={onSentimentFilterChange}
          />
          
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
              <TopDomainsCard data={topPositiveDomains} />
              <TopUnfavourableDomainsCard data={topUnfavourableDomains} />
              <KeywordsChartCard data={keywordData} />
          </div>

          <div className="mt-4 md:mt-6">
            <DataTable data={reputationData} />
          </div>

        </div>
    );
};

export default DashboardPage;