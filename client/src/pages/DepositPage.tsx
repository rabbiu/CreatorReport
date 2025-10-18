import { useState } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Header from '@/components/Header';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Copy, Check } from 'lucide-react';

const DEPOSIT_ADDRESS = 'TRXa4kQN8YnZ4pGk5M7vWxLbH9sT2cF3dE';

export default function DepositPage() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [amount, setAmount] = useState('');
  const [txnHash, setTxnHash] = useState('');
  const [copied, setCopied] = useState(false);

  const copyAddress = () => {
    navigator.clipboard.writeText(DEPOSIT_ADDRESS);
    setCopied(true);
    toast({ title: 'Address copied to clipboard!' });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setLocation('/auth');
      return;
    }
    toast({ title: 'Deposit request submitted!', description: 'Processing your deposit...' });
    setTimeout(() => setLocation('/orders'), 1000);
  };

  return (
    <div className="min-h-screen pb-16">
      <Header title="Deposit USDT" showBack onBack={() => setLocation('/')} />
      
      <div className="p-4 space-y-6">
        <Card>
          <CardContent className="p-6 space-y-6">
            <div className="space-y-3">
              <Label>USDT Deposit Address (TRC20)</Label>
              <div className="flex gap-2">
                <Input
                  value={DEPOSIT_ADDRESS}
                  readOnly
                  data-testid="input-deposit-address"
                  className="font-mono text-sm"
                />
                <Button
                  size="icon"
                  variant="outline"
                  onClick={copyAddress}
                  data-testid="button-copy-address"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Only send USDT (TRC20) to this address. Other tokens will be lost.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="deposit-amount">Amount (USDT)</Label>
                <Input
                  id="deposit-amount"
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  data-testid="input-deposit-amount"
                  className="text-lg font-mono"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="txn-hash">Transaction Hash</Label>
                <Input
                  id="txn-hash"
                  type="text"
                  placeholder="Enter transaction hash"
                  value={txnHash}
                  onChange={(e) => setTxnHash(e.target.value)}
                  data-testid="input-txn-hash"
                  className="font-mono text-sm"
                  required
                />
              </div>

              <Button type="submit" className="w-full" data-testid="button-submit-deposit">
                Submit Deposit
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="bg-accent/20 border-accent/50">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2">Important Notes</h3>
            <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
              <li>Minimum deposit: 10 USDT</li>
              <li>Deposits are credited after 1 network confirmation</li>
              <li>Processing time: 5-15 minutes</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
