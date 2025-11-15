
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import type { TopDomainDataPoint } from '../types';
import { TrendingDownIcon } from './icons';

interface TopUnfavourableDomainsCardProps {
  data: TopDomainDataPoint[];
}

const TopUnfavourableDomainsCard: React.FC<TopUnfavourableDomainsCardProps> = ({ data }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingDownIcon className="h-6 w-6 text-red-500" />
          Top Unfavourable Domains
        </CardTitle>
        <CardDescription>
          Websites with the most negative mentions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[420px] overflow-y-auto">
          {data.length > 0 ? (
            <ol className="space-y-4 pr-2">
              {data.map((domain, index) => (
                <li key={domain.name} className="flex items-center gap-4">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-destructive text-destructive-foreground font-bold text-sm">
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <a 
                      href={`https://www.google.com/search?q=${domain.name}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="font-semibold text-card-foreground hover:underline"
                    >
                      {domain.name}
                    </a>
                    <p className="text-sm text-muted-foreground">{domain.count} negative mentions</p>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              No unfavourable domains to rank.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default TopUnfavourableDomainsCard;
