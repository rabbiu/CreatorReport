import { Card, CardContent } from './ui/card';
import StatusBadge from './StatusBadge';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';

interface OrderCardProps {
  id: string;
  type: 'deposit' | 'sell';
  amount: number;
  status: 'processing' | 'completed' | 'failed';
  date: string;
  fundType?: string;
}

export default function OrderCard({ id, type, amount, status, date, fundType }: OrderCardProps) {
  return (
    <Card data-testid={`order-card-${id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className={`p-2 rounded-lg shrink-0 ${type === 'deposit' ? 'bg-chart-1/20' : 'bg-destructive/20'}`}>
              {type === 'deposit' ? (
                <ArrowDownLeft className="h-4 w-4 text-chart-1" />
              ) : (
                <ArrowUpRight className="h-4 w-4 text-destructive" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <h3 className="font-semibold capitalize truncate">{type}</h3>
                <StatusBadge status={status} />
              </div>
              {fundType && <p className="text-xs text-muted-foreground mb-1">{fundType}</p>}
              <p className="text-sm text-muted-foreground">{date}</p>
            </div>
          </div>
          <p className="text-lg font-bold font-mono shrink-0" data-testid="order-amount">
            ₹{amount.toLocaleString('en-IN')}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
