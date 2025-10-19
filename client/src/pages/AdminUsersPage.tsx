import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header';

const mockUsers = [
  { id: '1', username: 'john_doe', email: 'john@example.com', balance: 25450, orders: 12, status: 'active' },
  { id: '2', username: 'jane_smith', email: 'jane@example.com', balance: 18200, orders: 8, status: 'active' },
  { id: '3', username: 'trader_pro', email: 'trader@example.com', balance: 52300, orders: 24, status: 'active' },
  { id: '4', username: 'crypto_king', email: 'crypto@example.com', balance: 9500, orders: 5, status: 'suspended' },
  { id: '5', username: 'invest_master', email: 'invest@example.com', balance: 31200, orders: 15, status: 'active' },
];

export default function AdminUsersPage() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('admin_authenticated');
    if (!isAuthenticated) {
      setLocation('/admin/login');
    }
  }, [setLocation]);

  return (
    <div className="min-h-screen pb-4">
      <Header title="All Users" showBack onBack={() => setLocation('/admin/dashboard')} />
      
      <div className="p-4 space-y-3">
        {mockUsers.map((user) => (
          <Card key={user.id} data-testid={`user-card-${user.id}`}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold truncate">{user.username}</h3>
                    <Badge className={user.status === 'active' ? 'bg-chart-1/20 text-chart-1' : 'bg-destructive/20 text-destructive'}>
                      {user.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{user.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Balance</p>
                  <p className="font-mono font-semibold">₹{user.balance.toLocaleString('en-IN')}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Total Orders</p>
                  <p className="font-semibold">{user.orders}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
