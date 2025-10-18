import { useLocation } from 'wouter';
import { Wallet, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import FundCard from '@/components/FundCard';
import { useAuth } from '@/contexts/AuthContext';

const marketRates = [
  { name: 'Pure Funds', rate: 89.50, change24h: 2.45 },
  { name: 'Mix Funds', rate: 87.20, change24h: -1.23 },
  { name: 'Gaming Funds', rate: 88.75, change24h: 0.89 },
];

export default function HomePage() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  
  const walletBalance = 25450.00;

  const handleDeposit = () => {
    if (!user) {
      setLocation('/auth');
    } else {
      setLocation('/deposit');
    }
  };

  return (
    <div className="min-h-screen pb-16">
      <Header title="Dashboard" />
      
      <div className="p-4 space-y-6">
        <Card className="bg-gradient-to-br from-primary/20 to-primary/5">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-2">
              <Wallet className="h-5 w-5 text-primary" />
              <span className="text-sm text-muted-foreground">Wallet Balance</span>
            </div>
            <p className="text-4xl font-bold font-mono mb-4" data-testid="wallet-balance">
              ₹{walletBalance.toLocaleString('en-IN')}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Button 
                onClick={handleDeposit}
                className="gap-2"
                data-testid="button-deposit"
              >
                <ArrowDownLeft className="h-4 w-4" />
                Deposit
              </Button>
              <Button 
                variant="destructive"
                onClick={() => setLocation('/trade')}
                className="gap-2"
                data-testid="button-withdraw"
              >
                <ArrowUpRight className="h-4 w-4" />
                Sell
              </Button>
            </div>
          </CardContent>
        </Card>

        <div>
          <h2 className="text-xl font-semibold mb-4">Market Rates</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {marketRates.map((fund) => (
              <FundCard key={fund.name} {...fund} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
