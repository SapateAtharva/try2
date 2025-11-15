
import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import Header from "./components/Header";
import {
  processSentimentData,
  processRankData,
  processSentimentRankData,
  processKeywordsData,
  processTimeSeriesData,
  processTopPositiveDomains,
  processTopUnfavourableDomains,
  processChannelSentimentData,
  fetchReputationData,
  fetchStrategyData,
  fetchProgressData,
} from "./services/dataProcessor";
import type { ReputationData, StrategyData, ProgressData } from "./types";
import ErrorCard from "./components/ErrorCard";
import DashboardPage from "./components/DashboardPage";
import StrategicAnalysisPage from "./components/StrategicAnalysisPage";
import QueryForm from "./components/QueryForm";
import GenerateReportPage from "./components/GenerateReportPage";

type Page = 'dashboard' | 'strategy' | 'generateReport';

const App: React.FC = () => {
  const [reputationData, setReputationData] = useState<ReputationData[]>([]);
  const [strategyData, setStrategyData] = useState<StrategyData[]>([]);
  const [progressData, setProgressData] = useState<ProgressData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [sentimentFilter, setSentimentFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [triggerFetch, setTriggerFetch] = useState<number>(0);
  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(() => {
    // By default, show the dashboard. The form is only shown if an assessment is explicitly reset.
    return localStorage.getItem('impactAssessmentFormSubmitted') !== 'false';
  });
  const strategyDataFetched = useRef<boolean>(false);

  useEffect(() => {
    if (!isFormSubmitted) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    let intervalId: ReturnType<typeof setInterval>;
    let isMounted = true;

    const pollForData = async () => {
      try {
        if (!isMounted) return;
        const progress = await fetchProgressData();
        if (isMounted && progress) {
          setProgressData(progress);
        }

        const repData = await fetchReputationData();

        if (isMounted) {
          setReputationData(repData);
        }

        if (repData.length > 0) {
          if (isMounted && !strategyDataFetched.current) {
            strategyDataFetched.current = true;
            const stratData = await fetchStrategyData();
            if (isMounted) {
              setStrategyData(
                stratData.sort(
                  (a, b) => b.timestamp.toMillis() - a.timestamp.toMillis()
                )
              );
            }
          }

          if (isMounted) {
            setIsLoading(false);
            setError(null);
          }
        }
      } catch (err: any) {
        console.error("Error polling for data:", err);
        if (isMounted) {
          setError(err.message || "Failed to load data");
          setIsLoading(false);
        }
        clearInterval(intervalId);
      }
    };

    pollForData();
    intervalId = setInterval(pollForData, 5000);

    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, [isFormSubmitted, triggerFetch]);


  const filteredData = useMemo(() => {
    if (sentimentFilter === "all") {
      return reputationData;
    }
    return reputationData.filter(
      (post) => post.sentiment?.toLowerCase() === sentimentFilter
    );
  }, [reputationData, sentimentFilter]);

  const sentimentData = useMemo(() => processSentimentData(filteredData), [filteredData]);
  const rankData = useMemo(() => processRankData(filteredData), [filteredData]);
  const keywordData = useMemo(() => processKeywordsData(filteredData), [filteredData]);
  const timeSeriesData = useMemo(() => processTimeSeriesData(reputationData), [reputationData]);
  const { chartData: sentimentRankData, ranks: allRanks } = useMemo(
    () => processSentimentRankData(filteredData),
    [filteredData]
  );
  const topPositiveDomains = useMemo(() => processTopPositiveDomains(filteredData), [filteredData]);
  const topUnfavourableDomains = useMemo(() => processTopUnfavourableDomains(filteredData), [filteredData]);
  const channelSentimentData = useMemo(() => processChannelSentimentData(reputationData), [reputationData]);

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
  };
  
  const handleFormSubmit = async (formData: { person: string; keyword: string; topic: string; region: string; }) => {
    const N8N_WEBHOOK_URL = 'https://ibharatdigital.app.n8n.cloud/webhook/16f05f65-b5d8-42fb-8ca7-ff374d75f2c3'; 

    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorBody = await response.text();
        console.error('n8n response error:', errorBody);
        throw new Error(`The analysis service returned an error (Status: ${response.status}). Please check your configuration and try again.`);
      }
      
      localStorage.setItem('impactAssessmentFormSubmitted', 'true');
      setIsFormSubmitted(true);
    } catch (err) {
      console.error("Failed to submit analysis request:", err);
      if (err instanceof TypeError) { 
        throw new Error("A network error occurred. Please check your internet connection and the API endpoint configuration (including CORS).");
      }
      throw err;
    }
  };

  const handleNewAssessment = () => {
    // Set flag to 'false' to show the form on next page load
    localStorage.setItem('impactAssessmentFormSubmitted', 'false');
    setIsFormSubmitted(false);
    setCurrentPage('dashboard');
    setReputationData([]);
    setStrategyData([]);
    setProgressData(null);
    setError(null);
    setTriggerFetch(0);
    strategyDataFetched.current = false;
  };
  
  const handleRetry = () => {
    setError(null);
    setTriggerFetch(t => t + 1);
  };

  const renderContent = () => {
    if (!isFormSubmitted) {
      return (
        <div className="flex items-center justify-center min-h-[calc(100vh-10rem)] px-4">
          <QueryForm onFormSubmit={handleFormSubmit} />
        </div>
      );
    }

    if (error) {
      return <div className="p-4 md:p-6"><ErrorCard error={error} onRetry={handleRetry} /></div>;
    }

    if (currentPage === 'dashboard') {
      return (
        <DashboardPage
          isLoading={isLoading}
          progressData={progressData}
          reputationData={filteredData}
          strategyData={strategyData}
          sentimentData={sentimentData}
          rankData={rankData}
          keywordData={keywordData}
          timeSeriesData={timeSeriesData}
          sentimentRankData={{ chartData: sentimentRankData, ranks: allRanks }}
          topPositiveDomains={topPositiveDomains}
          topUnfavourableDomains={topUnfavourableDomains}
          channelSentimentData={channelSentimentData}
          sentimentFilter={sentimentFilter}
          onSentimentFilterChange={setSentimentFilter}
        />
      );
    }

    if (currentPage === 'strategy') {
      return <StrategicAnalysisPage strategyData={strategyData} />;
    }

    if (currentPage === 'generateReport') {
      return <GenerateReportPage reputationData={reputationData} strategyData={strategyData} />;
    }
  };

  return (
    <div className="min-h-screen w-full bg-secondary text-foreground">
      <Header
        currentPage={currentPage}
        onNavClick={handleNavClick}
        isNavVisible={isFormSubmitted && !error}
        onNewAssessment={handleNewAssessment}
        isLoading={isLoading}
      />
      <main className="p-4 md:p-6">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;