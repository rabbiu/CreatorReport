import { useState } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Header from '@/components/Header';
import { useToast } from '@/hooks/use-toast';

export default function PaymentMethodsPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [upiName, setUpiName] = useState('');
  const [upiId, setUpiId] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountNo, setAccountNo] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [mobile, setMobile] = useState('');

  const handleSaveUPI = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('UPI saved:', { upiName, upiId });
    toast({ title: 'UPI details saved successfully!' });
  };

  const handleSaveBank = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Bank saved:', { bankName, accountNo, ifsc, mobile });
    toast({ title: 'Bank details saved successfully!' });
  };

  return (
    <div className="min-h-screen pb-16">
      <Header title="Payment Methods" showBack onBack={() => setLocation('/profile')} />
      
      <div className="p-4 space-y-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">UPI Details</h3>
            <form onSubmit={handleSaveUPI} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="upi-name">Name</Label>
                <Input
                  id="upi-name"
                  type="text"
                  placeholder="John Doe"
                  value={upiName}
                  onChange={(e) => setUpiName(e.target.value)}
                  data-testid="input-upi-name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="upi-id">UPI ID</Label>
                <Input
                  id="upi-id"
                  type="text"
                  placeholder="yourname@upi"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  data-testid="input-upi-id"
                  required
                />
              </div>
              <Button type="submit" className="w-full" data-testid="button-save-upi">
                Save UPI Details
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Bank Details</h3>
            <form onSubmit={handleSaveBank} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="bank-name">Bank Name</Label>
                <Input
                  id="bank-name"
                  type="text"
                  placeholder="HDFC Bank"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  data-testid="input-bank-name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="account-no">Account Number</Label>
                <Input
                  id="account-no"
                  type="text"
                  placeholder="1234567890"
                  value={accountNo}
                  onChange={(e) => setAccountNo(e.target.value)}
                  data-testid="input-account-no"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ifsc">IFSC Code</Label>
                <Input
                  id="ifsc"
                  type="text"
                  placeholder="HDFC0001234"
                  value={ifsc}
                  onChange={(e) => setIfsc(e.target.value)}
                  data-testid="input-ifsc"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number</Label>
                <Input
                  id="mobile"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  data-testid="input-mobile"
                  required
                />
              </div>
              <Button type="submit" className="w-full" data-testid="button-save-bank">
                Save Bank Details
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
