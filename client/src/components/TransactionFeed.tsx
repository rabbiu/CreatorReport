import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';

const mockTransactions = [
  { id: 1, type: 'deposit', amount: 5000, time: '10:30 AM' },
  { id: 2, type: 'withdrawal', amount: 3500, time: '11:15 AM' },
  { id: 3, type: 'deposit', amount: 8000, time: '02:45 PM' },
  { id: 4, type: 'withdrawal', amount: 2000, time: '04:20 PM' },
  { id: 5, type: 'deposit', amount: 6500, time: '05:10 PM' },
];

export default function TransactionFeed() {
  const doubledTransactions = [...mockTransactions, ...mockTransactions];
  
  return (
    <div className="relative h-32 overflow-hidden">
      <div className="absolute inset-0 animate-slide-up">
        <div className="space-y-2">
          {doubledTransactions.map((tx, idx) => (
            <div
              key={`${tx.id}-${idx}`}
              className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
              data-testid={`transaction-${idx}`}
            >
              <div className="flex items-center gap-2">
                {tx.type === 'deposit' ? (
                  <ArrowDownLeft className="h-4 w-4 text-chart-1" />
                ) : (
                  <ArrowUpRight className="h-4 w-4 text-destructive" />
                )}
                <div>
                  <p className="text-sm font-medium capitalize">{tx.type}</p>
                  <p className="text-xs text-muted-foreground">{tx.time}</p>
                </div>
              </div>
              <p className="text-sm font-mono font-semibold">
                {tx.type === 'deposit' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
