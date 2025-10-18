import { useLocation } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import { useAuth } from '@/contexts/AuthContext';
import { Users, TrendingUp } from 'lucide-react';

export default function TeamPage() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen pb-16">
        <Header title="Team" />
        <div className="flex flex-col items-center justify-center p-8 text-center">
          <p className="text-muted-foreground mb-4">Please sign in to view your team</p>
          <Button onClick={() => setLocation('/auth')} data-testid="button-signin-prompt">
            Sign In
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-16">
      <Header title="Team & Referrals" />
      
      <div className="p-4 space-y-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-lg bg-primary/20">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Team Members</p>
                <p className="text-2xl font-bold" data-testid="team-count">12</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-chart-1/20">
                <TrendingUp className="h-6 w-6 text-chart-1" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Commission Earned (1.5%)</p>
                <p className="text-2xl font-bold font-mono" data-testid="commission-earned">
                  ₹3,450.00
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-3">Referral Link</h3>
            <div className="p-3 rounded-lg bg-muted/50 font-mono text-sm break-all" data-testid="referral-link">
              https://usdttrade.app/ref/{user.uid.slice(0, 8)}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Share this link to earn 1.5% commission on all trades
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
