
// New `ReputationData` for `db` collection
export interface ReputationData {
  id: string;
  channel_sentiment_score?: number;
  domain: string;
  impact_score: number;
  keywords_against: string;
  person: string;
  rank: string;
  reasoning: string;
  sentiment: string;
  source: string;
  timestamp: any;
}

// New `StrategyData` for `db2` collection
export interface StrategyData {
  id: string;
  headline: string;
  overall_tone: string;
  person: string;
  press_release_text: string;
  recommended_strategy: string;
  statement_for_release: string;
  timestamp: any;
}

// New type for progress tracking
export interface ProgressData {
  id: string;
  progress: number;
  postCount: number;
  timestamp: any;
  step: string;
}


export interface SentimentDataPoint {
  name: string;
  value: number;
  fill: string;
}

export interface RankDataPoint {
  name: string;
  count: number;
}

export interface KeywordDataPoint {
  name: string;
  count: number;
}

export type Sentiment = "positive" | "negative" | "neutral" | string;
export type Rank = "very favourable" | "neutral" | "unfavourable" | string;

export interface TimeSeriesDataPoint {
  date: string;
  positive: number;
  negative: number;
  neutral: number;
}

// New type for Top Positive Domains
export interface TopDomainDataPoint {
  name: string;
  count: number;
}

// New type for Strategy Time Series Chart
export interface StrategyTimeSeriesDataPoint {
  date: string;
  Favourable: number;
  Unfavourable: number;
  Neutral: number;
}

// New type for Channel Sentiment card
export interface ChannelSentimentDataPoint {
  name: string;
  score: number;
}
