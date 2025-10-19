import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import Header from '@/components/Header';
import { useToast } from '@/hooks/use-toast';

export default function AdminSettingsPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('admin_authenticated');
    if (!isAuthenticated) {
      setLocation('/admin/login');
    }
  }, [setLocation]);

  const [settings, setSettings] = useState({
    platformName: 'USDT Trading Platform',
    minDeposit: '10',
    maxDeposit: '100000',
    minWithdraw: '100',
    depositEnabled: true,
    withdrawEnabled: true,
    maintenanceMode: false,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Settings saved:', settings);
    toast({ title: 'Platform settings updated successfully!' });
  };

  return (
    <div className="min-h-screen pb-4">
      <Header title="Platform Settings" showBack onBack={() => setLocation('/admin/dashboard')} />
      
      <div className="p-4 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>General Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="platform-name">Platform Name</Label>
                  <Input
                    id="platform-name"
                    type="text"
                    value={settings.platformName}
                    onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
                    data-testid="input-platform-name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="min-deposit">Minimum Deposit (USDT)</Label>
                  <Input
                    id="min-deposit"
                    type="number"
                    value={settings.minDeposit}
                    onChange={(e) => setSettings({ ...settings, minDeposit: e.target.value })}
                    data-testid="input-min-deposit"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="max-deposit">Maximum Deposit (USDT)</Label>
                  <Input
                    id="max-deposit"
                    type="number"
                    value={settings.maxDeposit}
                    onChange={(e) => setSettings({ ...settings, maxDeposit: e.target.value })}
                    data-testid="input-max-deposit"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="min-withdraw">Minimum Withdrawal (INR)</Label>
                  <Input
                    id="min-withdraw"
                    type="number"
                    value={settings.minWithdraw}
                    onChange={(e) => setSettings({ ...settings, minWithdraw: e.target.value })}
                    data-testid="input-min-withdraw"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="deposit-enabled">Enable Deposits</Label>
                    <p className="text-sm text-muted-foreground">Allow users to deposit USDT</p>
                  </div>
                  <Switch
                    id="deposit-enabled"
                    checked={settings.depositEnabled}
                    onCheckedChange={(checked) => setSettings({ ...settings, depositEnabled: checked })}
                    data-testid="switch-deposit-enabled"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="withdraw-enabled">Enable Withdrawals</Label>
                    <p className="text-sm text-muted-foreground">Allow users to sell USDT</p>
                  </div>
                  <Switch
                    id="withdraw-enabled"
                    checked={settings.withdrawEnabled}
                    onCheckedChange={(checked) => setSettings({ ...settings, withdrawEnabled: checked })}
                    data-testid="switch-withdraw-enabled"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="maintenance-mode">Maintenance Mode</Label>
                    <p className="text-sm text-muted-foreground">Disable platform for maintenance</p>
                  </div>
                  <Switch
                    id="maintenance-mode"
                    checked={settings.maintenanceMode}
                    onCheckedChange={(checked) => setSettings({ ...settings, maintenanceMode: checked })}
                    data-testid="switch-maintenance-mode"
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" data-testid="button-save-settings">
                Save Settings
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
