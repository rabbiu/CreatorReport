import { useState } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import MPINInput from '@/components/MPINInput';
import { useToast } from '@/hooks/use-toast';

export default function MPINSetupPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [mpin, setMpin] = useState('');
  const [confirmMpin, setConfirmMpin] = useState('');

  const handleSaveMPIN = () => {
    if (mpin.length !== 6) {
      toast({ title: 'Please enter a 6-digit MPIN', variant: 'destructive' });
      return;
    }
    if (mpin !== confirmMpin) {
      toast({ title: 'MPINs do not match', variant: 'destructive' });
      return;
    }
    console.log('MPIN saved:', mpin);
    toast({ title: 'MPIN setup successfully!' });
    setLocation('/profile');
  };

  return (
    <div className="min-h-screen pb-16">
      <Header title="MPIN Setup" showBack onBack={() => setLocation('/profile')} />
      
      <div className="p-4 space-y-6">
        <Card>
          <CardContent className="p-6 space-y-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Enter New MPIN</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Create a 6-digit PIN to secure your transactions
                </p>
                <MPINInput value={mpin} onChange={setMpin} />
              </div>

              <div>
                <h3 className="font-semibold mb-2">Confirm MPIN</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Re-enter your MPIN to confirm
                </p>
                <MPINInput value={confirmMpin} onChange={setConfirmMpin} />
              </div>
            </div>

            <Button 
              onClick={handleSaveMPIN} 
              className="w-full"
              data-testid="button-save-mpin"
            >
              Save MPIN
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
