import { useEffect } from 'react';
import { useLocation } from 'wouter';
import Header from '@/components/Header';
import OrderCard from '@/components/OrderCard';

const mockOrders = [
  { id: '1', type: 'deposit' as const, amount: 5000, status: 'completed' as const, date: 'Oct 18, 2025 10:30 AM', user: 'john_doe' },
  { id: '2', type: 'sell' as const, amount: 8950, status: 'processing' as const, date: 'Oct 18, 2025 11:15 AM', fundType: 'Pure Funds', user: 'jane_smith' },
  { id: '3', type: 'deposit' as const, amount: 10000, status: 'completed' as const, date: 'Oct 17, 2025 09:20 AM', user: 'trader_pro' },
  { id: '4', type: 'sell' as const, amount: 4360, status: 'failed' as const, date: 'Oct 17, 2025 03:45 PM', fundType: 'Gaming Funds', user: 'crypto_king' },
  { id: '5', type: 'deposit' as const, amount: 7500, status: 'completed' as const, date: 'Oct 16, 2025 02:15 PM', user: 'invest_master' },
  { id: '6', type: 'sell' as const, amount: 12500, status: 'processing' as const, date: 'Oct 16, 2025 04:30 PM', fundType: 'Mix Funds', user: 'john_doe' },
];

export default function AdminOrdersPage() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('admin_authenticated');
    if (!isAuthenticated) {
      setLocation('/admin/login');
    }
  }, [setLocation]);

  return (
    <div className="min-h-screen pb-4">
      <Header title="All Orders" showBack onBack={() => setLocation('/admin/dashboard')} />
      
      <div className="p-4 space-y-3">
        {mockOrders.map((order) => (
          <div key={order.id}>
            <OrderCard {...order} />
            <p className="text-xs text-muted-foreground mt-1 ml-4">User: {order.user}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
