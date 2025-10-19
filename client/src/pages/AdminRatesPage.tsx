import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Header from '@/components/Header';
import { useToast } from '@/hooks/use-toast';

export default function AdminRatesPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('admin_authenticated');
    if (!isAuthenticated) {
      setLocation('/admin/login');
    }
  }, [setLocation]);

  const [rates, setRates] = useState({
    pure: '89.50',
    mix: '87.20',
    gaming: '88.75',
    commission: '1.5',
  });

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Updated rates:', rates);
    toast({ title: 'Exchange rates updated successfully!' });
  };

  return (
    <div className="min-h-screen pb-4">
      <Header title="Manage Rates" showBack onBack={() => setLocation('/admin/dashboard')} />
      
      <div className="p-4 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Exchange Rates (USDT to INR)</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUpdate} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="pure-rate">Pure Funds Rate</Label>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">₹</span>
                    <Input
                      id="pure-rate"
                      type="number"
                      step="0.01"
                      value={rates.pure}
                      onChange={(e) => setRates({ ...rates, pure: e.target.value })}
                      data-testid="input-pure-rate"
                      className="font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mix-rate">Mix Funds Rate</Label>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">₹</span>
                    <Input
                      id="mix-rate"
                      type="number"
                      step="0.01"
                      value={rates.mix}
                      onChange={(e) => setRates({ ...rates, mix: e.target.value })}
                      data-testid="input-mix-rate"
                      className="font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gaming-rate">Gaming Funds Rate</Label>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">₹</span>
                    <Input
                      id="gaming-rate"
                      type="number"
                      step="0.01"
                      value={rates.gaming}
                      onChange={(e) => setRates({ ...rates, gaming: e.target.value })}
                      data-testid="input-gaming-rate"
                      className="font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="commission-rate">Commission Rate</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="commission-rate"
                      type="number"
                      step="0.1"
                      value={rates.commission}
                      onChange={(e) => setRates({ ...rates, commission: e.target.value })}
                      data-testid="input-commission-rate"
                      className="font-mono"
                    />
                    <span className="text-muted-foreground">%</span>
                  </div>
                </div>
              </div>

              <Button type="submit" className="w-full" data-testid="button-update-rates">
                Update Rates
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="bg-accent/20 border-accent/50">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2">Important</h3>
            <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
              <li>Rate changes apply to all new transactions immediately</li>
              <li>Existing orders maintain their original rates</li>
              <li>Commission rate affects team referral earnings</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
