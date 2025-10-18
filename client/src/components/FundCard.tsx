import { Card, CardContent } from './ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface FundCardProps {
  name: string;
  rate: number;
  change24h: number;
}

export default function FundCard({ name, rate, change24h }: FundCardProps) {
  const isPositive = change24h >= 0;
  
  return (
    <Card className="hover-elevate" data-testid={`fund-card-${name.toLowerCase().replace(' ', '-')}`}>
      <CardContent className="p-4">
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-muted-foreground">{name}</h3>
          <p className="text-2xl font-bold font-mono" data-testid="fund-rate">
            ₹{rate.toFixed(2)}
          </p>
          <div className="flex items-center gap-1">
            {isPositive ? (
              <TrendingUp className="h-4 w-4 text-chart-1" />
            ) : (
              <TrendingDown className="h-4 w-4 text-destructive" />
            )}
            <span className={`text-sm font-medium ${isPositive ? 'text-chart-1' : 'text-destructive'}`}>
              {isPositive ? '+' : ''}{change24h.toFixed(2)}%
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
