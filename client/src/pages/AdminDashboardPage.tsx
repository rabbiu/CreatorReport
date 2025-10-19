import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import { Users, TrendingUp, FileText, Settings, LogOut } from 'lucide-react';

export default function AdminDashboardPage() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('admin_authenticated');
    if (!isAuthenticated) {
      setLocation('/admin/login');
    }
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem('admin_authenticated');
    setLocation('/admin/login');
  };

  const stats = [
    { label: 'Total Users', value: '1,234', icon: Users, color: 'text-chart-1' },
    { label: 'Total Volume', value: '₹45.2L', icon: TrendingUp, color: 'text-chart-2' },
    { label: 'Pending Orders', value: '23', icon: FileText, color: 'text-chart-3' },
    { label: 'Commission Earned', value: '₹67,850', icon: Settings, color: 'text-chart-1' },
  ];

  const menuItems = [
    { label: 'Manage Exchange Rates', path: '/admin/rates' },
    { label: 'View All Users', path: '/admin/users' },
    { label: 'View All Orders', path: '/admin/orders' },
    { label: 'Platform Settings', path: '/admin/settings' },
  ];

  return (
    <div className="min-h-screen pb-4">
      <Header title="Admin Dashboard" />
      
      <div className="p-4 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-lg bg-muted/50`}>
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => setLocation(item.path)}
                data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                className="w-full flex items-center justify-between p-3 rounded-lg hover-elevate active-elevate-2 text-left"
              >
                <span>{item.label}</span>
                <span className="text-muted-foreground">›</span>
              </button>
            ))}
          </CardContent>
        </Card>

        <Button
          variant="destructive"
          onClick={handleLogout}
          className="w-full gap-2"
          data-testid="button-admin-logout"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}
