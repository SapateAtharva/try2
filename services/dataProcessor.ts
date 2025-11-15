import type { ReputationData, StrategyData, SentimentDataPoint, RankDataPoint, KeywordDataPoint, Sentiment, Rank, TimeSeriesDataPoint, TopDomainDataPoint, StrategyTimeSeriesDataPoint, ChannelSentimentDataPoint, ProgressData } from '../types';
import { db } from '../firebaseConfig';
import { SENTIMENT_COLORS } from '../constants';


// Fix: Updated to use Firebase v9 compat API for Firestore queries.
export const fetchReputationData = async (): Promise<ReputationData[]> => {
  try {
    const dbCollection = db.collection("db");
    const dataQuery = dbCollection.orderBy("timestamp", "desc").limit(200); // Increased limit
    const querySnapshot = await dataQuery.get();

    if (querySnapshot.empty) {
      console.warn("No documents found in 'db' collection.");
      return [];
    }

    const data = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as ReputationData[];

    console.log(`Fetched ${data.length} documents from 'db'.`);
    return data;
  } catch (err) {
    console.error("Firebase fetch error from 'db':", err);
    if (err instanceof Error) {
      if (err.message.includes("Missing or insufficient permissions")) {
        throw new Error("Firestore permission denied for 'db' collection — check your security rules.");
      }
      if (err.message.includes("indexes")) {
        throw new Error("Firestore index not found for 'db' collection. Please create a composite index on the 'timestamp' field (descending).");
      }
      throw new Error(`Failed to fetch Firestore data from 'db': ${err.message}`);
    }
    throw new Error("Unknown error occurred while fetching Firestore data from 'db'.");
  }
};

// Fix: Updated to use Firebase v9 compat API for Firestore queries.
export const fetchStrategyData = async (): Promise<StrategyData[]> => {
  try {
    const db2Collection = db.collection("db2");
    const dataQuery = db2Collection.orderBy("timestamp", "desc").limit(100);
    const querySnapshot = await dataQuery.get();

    if (querySnapshot.empty) {
      console.warn("No documents found in 'db2' collection.");
      return [];
    }

    const data = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as StrategyData[];
    
    console.log(`Fetched ${data.length} strategy documents from 'db2'.`);
    return data;
  } catch (err) {
    console.error("Firebase fetch error from 'db2':", err);
    if (err instanceof Error) {
      if (err.message.includes("Missing or insufficient permissions")) {
        throw new Error("Firestore permission denied for 'db2' collection — check your security rules.");
      }
      if (err.message.includes("indexes")) {
        throw new Error("Firestore index not found for 'db2' collection. Please create a composite index on the 'timestamp' field (descending).");
      }
      throw new Error(`Failed to fetch Firestore data from 'db2': ${err.message}`);
    }
    throw new Error("Unknown error occurred while fetching Firestore data from 'db2'.");
  }
};

// Fix: Updated to use Firebase v9 compat API for Firestore queries.
export const fetchProgressData = async (): Promise<ProgressData | null> => {
  try {
    const docRef = db.doc("no_of_post_found/current");
    const docSnap = await docRef.get();

    if (docSnap.exists) {
      return { id: docSnap.id, ...docSnap.data() } as ProgressData;
    } else {
      console.warn("Progress document 'current' not found in 'no_of_post_found'.");
      return null;
    }
  } catch (err) {
    console.error("Firebase fetch error from 'no_of_post_found':", err);
    if (err instanceof Error) {
      if (err.message.includes("Missing or insufficient permissions")) {
        throw new Error("Firestore permission denied for 'no_of_post_found' collection — check your security rules.");
      }
      throw new Error(`Failed to fetch Firestore data from 'no_of_post_found': ${err.message}`);
    }
    throw new Error("Unknown error occurred while fetching Firestore data from 'no_of_post_found'.");
  }
};


export const processSentimentData = (data: ReputationData[]): SentimentDataPoint[] => {
  if (!data) return [];
  const sentimentCounts = data.reduce((acc, post) => {
    const sentiment = post.sentiment?.toLowerCase() || 'unknown';
    acc[sentiment] = (acc[sentiment] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(sentimentCounts).map(([key, value]) => ({
    name: key.charAt(0).toUpperCase() + key.slice(1),
    value: value,
    fill: SENTIMENT_COLORS[key as keyof typeof SENTIMENT_COLORS] || '#cccccc'
  })).filter(d => d.value > 0);
};

export const processRankData = (data: ReputationData[]): RankDataPoint[] => {
  if (!data) return [];
  const rankCounts = data.reduce((acc, post) => {
    const rank = post.rank?.toLowerCase() || 'unknown';
    acc[rank] = (acc[rank] || 0) + 1;
    return acc;
  }, {} as Record<Rank, number>);

  return Object.entries(rankCounts)
    .map(([key, value]) => ({
      name: key.charAt(0).toUpperCase() + key.slice(1),
      count: value,
    }))
    .sort((a, b) => b.count - a.count);
};

export interface SentimentRankDataPoint {
  name: string; // Sentiment name
  [rank: string]: number | string; // Rank counts
}

export const processSentimentRankData = (data: ReputationData[]): { chartData: SentimentRankDataPoint[], ranks: string[] } => {
    if (!data) return { chartData: [], ranks: [] };
    const sentimentGroups: Record<Sentiment, Record<Rank, number>> = {};
    const allRanks = new Set<string>();

    data.forEach(post => {
        const sentiment = post.sentiment?.toLowerCase() || 'unknown';
        const rank = post.rank?.toLowerCase() || 'unknown';
        allRanks.add(rank);

        if (!sentimentGroups[sentiment]) {
            sentimentGroups[sentiment] = {};
        }
        sentimentGroups[sentiment][rank] = (sentimentGroups[sentiment][rank] || 0) + 1;
    });

    const rankList = Array.from(allRanks);
    
    const chartData: SentimentRankDataPoint[] = Object.entries(sentimentGroups).map(([sentiment, ranksCount]) => {
        const dataPoint: SentimentRankDataPoint = {
            name: sentiment.charAt(0).toUpperCase() + sentiment.slice(1),
        };
        rankList.forEach(rank => {
            dataPoint[rank] = ranksCount[rank] || 0;
        });
        return dataPoint;
    });

    const sentimentOrder = ['Positive', 'Neutral', 'Negative'];
    chartData.sort((a, b) => sentimentOrder.indexOf(a.name as string) - sentimentOrder.indexOf(b.name as string));

    return { chartData, ranks: rankList };
};

export const processKeywordsData = (data: ReputationData[]): KeywordDataPoint[] => {
  if (!data) return [];
  const keywordCounts = data.reduce((acc, post) => {
    if (post.keywords_against && typeof post.keywords_against === 'string') {
      const keywords = post.keywords_against.split(',').map(kw => kw.trim().toLowerCase());
      keywords.forEach(keyword => {
        if (keyword) {
          acc[keyword] = (acc[keyword] || 0) + 1;
        }
      });
    }
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(keywordCounts)
    .map(([key, value]) => ({
      name: key.charAt(0).toUpperCase() + key.slice(1),
      count: value,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10); // Return top 10
};

export const processTimeSeriesData = (data: ReputationData[]): TimeSeriesDataPoint[] => {
  if (!data) return [];

  const dailyCounts: Record<string, { positive: number; negative: number; neutral: number }> = {};

  data.forEach(post => {
    if (!post.timestamp) return;
    const dateObj = post.timestamp.toDate ? post.timestamp.toDate() : new Date(post.timestamp);
    if (isNaN(dateObj.getTime())) return;

    const date = dateObj.toISOString().split('T')[0];
    const sentiment = post.sentiment?.toLowerCase() || 'unknown';

    if (!dailyCounts[date]) {
      dailyCounts[date] = { positive: 0, negative: 0, neutral: 0 };
    }
    if (sentiment === 'positive' || sentiment === 'negative' || sentiment === 'neutral') {
      dailyCounts[date][sentiment]++;
    }
  });

  return Object.entries(dailyCounts)
    .map(([date, counts]) => ({
      date,
      ...counts,
    }))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

export const processTopPositiveDomains = (data: ReputationData[]): TopDomainDataPoint[] => {
  if (!data) return [];
  const domainCounts = data
    .filter(post => post.sentiment?.toLowerCase() === 'positive')
    .reduce((acc, post) => {
      if (post.domain) {
        acc[post.domain] = (acc[post.domain] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);

  return Object.entries(domainCounts)
    .map(([domain, count]) => ({
      name: domain,
      count: count,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 7); // Return top 7 domains
};

export const processTopUnfavourableDomains = (data: ReputationData[]): TopDomainDataPoint[] => {
  if (!data) return [];
  const domainCounts = data
    .filter(post => post.sentiment?.toLowerCase() === 'negative')
    .reduce((acc, post) => {
      if (post.domain) {
        acc[post.domain] = (acc[post.domain] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);

  return Object.entries(domainCounts)
    .map(([domain, count]) => ({
      name: domain,
      count: count,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 7); // Return top 7 domains
};

export const processStrategyTimeSeriesData = (data: StrategyData[]): StrategyTimeSeriesDataPoint[] => {
  if (!data) return [];

  const dailyCounts: Record<string, { Favourable: number; Unfavourable: number; Neutral: number }> = {};

  data.forEach(item => {
    if (!item.timestamp) return;
    const dateObj = item.timestamp.toDate ? item.timestamp.toDate() : new Date(item.timestamp);
    if (isNaN(dateObj.getTime())) return;

    const date = dateObj.toISOString().split('T')[0];
    let tone = item.overall_tone || 'Neutral';
    if (tone.toLowerCase() === 'favourable') tone = 'Favourable';
    if (tone.toLowerCase() === 'unfavourable') tone = 'Unfavourable';


    if (!dailyCounts[date]) {
      dailyCounts[date] = { Favourable: 0, Unfavourable: 0, Neutral: 0 };
    }
    if (tone === 'Favourable' || tone === 'Unfavourable' || tone === 'Neutral') {
      dailyCounts[date][tone]++;
    }
  });

  return Object.entries(dailyCounts)
    .map(([date, counts]) => ({
      date,
      ...counts,
    }))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

export const processChannelSentimentData = (data: ReputationData[]): ChannelSentimentDataPoint[] => {
    if (!data) return [];
    const domainScores: Record<string, { totalScore: number; count: number }> = {};

    data.forEach(post => {
        if (post.domain && typeof post.channel_sentiment_score === 'number') {
            if (!domainScores[post.domain]) {
                domainScores[post.domain] = { totalScore: 0, count: 0 };
            }
            domainScores[post.domain].totalScore += post.channel_sentiment_score;
            domainScores[post.domain].count++;
        }
    });

    return Object.entries(domainScores)
        .map(([domain, { totalScore, count }]) => ({
            name: domain,
            score: Math.round(totalScore / count),
        }))
        .sort((a, b) => b.score - a.score);
};