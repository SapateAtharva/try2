
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import type { TopDomainDataPoint } from '../types';
import { TrophyIcon } from './icons';

interface TopDomainsCardProps {
  data: TopDomainDataPoint[];
}

const TopDomainsCard: React.FC<TopDomainsCardProps> = ({ data }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrophyIcon className="h-6 w-6 text-amber-500" />
          Top Favorable Domains
        </CardTitle>
        <CardDescription>
          Websites with the most positive mentions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[420px] overflow-y-auto">
          {data.length > 0 ? (
            <ol className="space-y-4 pr-2">
              {data.map((domain, index) => (
                <li key={domain.name} className="flex items-center gap-4">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold text-sm">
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
                    <p className="text-sm text-muted-foreground">{domain.count} positive mentions</p>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              No positive domains to rank.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default TopDomainsCard;
