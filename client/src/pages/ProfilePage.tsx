import { useLocation } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import TransactionFeed from '@/components/TransactionFeed';
import { useAuth } from '@/contexts/AuthContext';
import { Wallet, Settings, Shield, CreditCard, MessageCircle, LogOut } from 'lucide-react';

export default function ProfilePage() {
  const [, setLocation] = useLocation();
  const { user, signOut } = useAuth();

  const walletBalance = 25450.00;

  const handleSignOut = async () => {
    await signOut();
    setLocation('/');
  };

  const menuItems = [
    { icon: Settings, label: 'Account Settings', path: '/profile/settings' },
    { icon: Shield, label: 'MPIN Setup', path: '/profile/mpin' },
    { icon: CreditCard, label: 'Payment Methods', path: '/profile/payment' },
    { icon: MessageCircle, label: 'Customer Support', path: '/profile/support' },
  ];

  return (
    <div className="min-h-screen pb-16">
      <Header title="Profile" />
      
      <div className="p-4 space-y-6">
        {user ? (
          <>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">
                      {user.username.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-xl font-bold truncate" data-testid="user-username">{user.username}</h2>
                    <p className="text-sm text-muted-foreground truncate" data-testid="user-email">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <Wallet className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Wallet Balance</span>
                </div>
                <p className="text-3xl font-bold font-mono" data-testid="profile-balance">
                  ₹{walletBalance.toLocaleString('en-IN')}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">Recent Transactions</h3>
                <TransactionFeed />
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">Management</h3>
                <div className="space-y-2">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.path}
                        onClick={() => setLocation(item.path)}
                        data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                        className="w-full flex items-center gap-3 p-3 rounded-lg hover-elevate active-elevate-2 text-left"
                      >
                        <Icon className="h-5 w-5 text-muted-foreground" />
                        <span className="flex-1">{item.label}</span>
                        <span className="text-muted-foreground">›</span>
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Button
              variant="destructive"
              onClick={handleSignOut}
              className="w-full gap-2"
              data-testid="button-signout"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </>
        ) : (
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground mb-4">Sign in to access your profile</p>
              <Button onClick={() => setLocation('/auth')} data-testid="button-signin">
                Sign In / Sign Up
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
