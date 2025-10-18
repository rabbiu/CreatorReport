import { useState } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import Header from '@/components/Header';
import MPINInput from '@/components/MPINInput';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { AlertCircle } from 'lucide-react';

const fundRates = {
  pure: 89.50,
  mix: 87.20,
  gaming: 88.75,
};

export default function TradePage() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [fundType, setFundType] = useState<'pure' | 'mix' | 'gaming'>('pure');
  const [payoutMethod, setPayoutMethod] = useState<'bank' | 'upi'>('upi');
  const [amount, setAmount] = useState('');
  const [showMPINDialog, setShowMPINDialog] = useState(false);
  const [showRiskDialog, setShowRiskDialog] = useState(false);
  const [mpin, setMpin] = useState('');

  const usdtAmount = amount ? parseFloat(amount) : 0;
  const inrAmount = usdtAmount * fundRates[fundType];

  const handleSubmit = () => {
    if (!user) {
      setLocation('/auth');
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      toast({ title: 'Please enter a valid amount', variant: 'destructive' });
      return;
    }
    setShowMPINDialog(true);
  };

  const handleMPINComplete = (pin: string) => {
    console.log('MPIN entered:', pin);
    setShowMPINDialog(false);
    toast({ title: 'Order placed successfully!' });
    setTimeout(() => setLocation('/orders'), 1000);
  };

  const analyzeRisk = () => {
    setShowRiskDialog(true);
  };

  return (
    <div className="min-h-screen pb-16">
      <Header title="Sell USDT" />
      
      <div className="p-4 space-y-6">
        <Card>
          <CardContent className="p-6 space-y-6">
            <div className="space-y-3">
              <Label>Select Fund Type</Label>
              <RadioGroup value={fundType} onValueChange={(v) => setFundType(v as any)}>
                <div className="flex items-center space-x-2 p-3 rounded-lg border hover-elevate">
                  <RadioGroupItem value="pure" id="pure" data-testid="radio-pure" />
                  <Label htmlFor="pure" className="flex-1 cursor-pointer">
                    <div className="flex justify-between">
                      <span>Pure Funds</span>
                      <span className="font-mono font-semibold">₹{fundRates.pure}</span>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 rounded-lg border hover-elevate">
                  <RadioGroupItem value="mix" id="mix" data-testid="radio-mix" />
                  <Label htmlFor="mix" className="flex-1 cursor-pointer">
                    <div className="flex justify-between">
                      <span>Mix Funds</span>
                      <span className="font-mono font-semibold">₹{fundRates.mix}</span>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 rounded-lg border hover-elevate">
                  <RadioGroupItem value="gaming" id="gaming" data-testid="radio-gaming" />
                  <Label htmlFor="gaming" className="flex-1 cursor-pointer">
                    <div className="flex justify-between">
                      <span>Gaming Funds</span>
                      <span className="font-mono font-semibold">₹{fundRates.gaming}</span>
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label>Payout Method</Label>
              <RadioGroup value={payoutMethod} onValueChange={(v) => setPayoutMethod(v as any)}>
                <div className="flex items-center space-x-2 p-3 rounded-lg border hover-elevate">
                  <RadioGroupItem value="upi" id="upi" data-testid="radio-upi" />
                  <Label htmlFor="upi" className="flex-1 cursor-pointer">UPI</Label>
                </div>
                <div className="flex items-center space-x-2 p-3 rounded-lg border hover-elevate">
                  <RadioGroupItem value="bank" id="bank" data-testid="radio-bank" />
                  <Label htmlFor="bank" className="flex-1 cursor-pointer">Bank Transfer</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">USDT Amount</Label>
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                data-testid="input-amount"
                className="text-lg font-mono"
              />
            </div>

            {amount && (
              <div className="p-4 rounded-lg bg-muted/50">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">You will receive</span>
                  <span className="text-2xl font-bold font-mono" data-testid="text-inr-amount">
                    ₹{inrAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={analyzeRisk}
                className="flex-1 gap-2"
                data-testid="button-analyze-risk"
              >
                <AlertCircle className="h-4 w-4" />
                Analyze Risk
              </Button>
              <Button
                onClick={handleSubmit}
                className="flex-1"
                data-testid="button-confirm-sell"
              >
                Confirm Sell
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={showMPINDialog} onOpenChange={setShowMPINDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enter MPIN</DialogTitle>
            <DialogDescription>
              Enter your 6-digit MPIN to confirm the transaction
            </DialogDescription>
          </DialogHeader>
          <div className="py-6">
            <MPINInput 
              value={mpin} 
              onChange={setMpin}
              onComplete={handleMPINComplete}
            />
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showRiskDialog} onOpenChange={setShowRiskDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Transaction Risk Analysis</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Based on your selected {fundType} funds with amount of {usdtAmount} USDT:
            </p>
            <div className="p-4 rounded-lg bg-muted/50">
              <p className="text-sm">
                ✓ Market conditions are stable<br />
                ✓ Exchange rate is competitive<br />
                ✓ {payoutMethod === 'upi' ? 'UPI transfer typically completes in minutes' : 'Bank transfer typically completes in 1-2 hours'}<br />
                ⚠ Transaction fee: 1.5%
              </p>
            </div>
            <Button onClick={() => setShowRiskDialog(false)} className="w-full">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
