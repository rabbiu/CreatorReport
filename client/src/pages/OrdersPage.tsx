import { useLocation } from 'wouter';
import Header from '@/components/Header';
import OrderCard from '@/components/OrderCard';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';

const mockOrders = [
  { id: '1', type: 'deposit' as const, amount: 5000, status: 'completed' as const, date: 'Oct 18, 2025 10:30 AM' },
  { id: '2', type: 'sell' as const, amount: 8950, status: 'processing' as const, date: 'Oct 18, 2025 11:15 AM', fundType: 'Pure Funds' },
  { id: '3', type: 'deposit' as const, amount: 10000, status: 'completed' as const, date: 'Oct 17, 2025 09:20 AM' },
  { id: '4', type: 'sell' as const, amount: 4360, status: 'failed' as const, date: 'Oct 17, 2025 03:45 PM', fundType: 'Gaming Funds' },
  { id: '5', type: 'deposit' as const, amount: 7500, status: 'completed' as const, date: 'Oct 16, 2025 02:15 PM' },
];

export default function OrdersPage() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen pb-16">
        <Header title="Order History" />
        <div className="flex flex-col items-center justify-center p-8 text-center">
          <p className="text-muted-foreground mb-4">Please sign in to view your order history</p>
          <Button onClick={() => setLocation('/auth')} data-testid="button-signin-prompt">
            Sign In
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-16">
      <Header title="Order History" />
      
      <div className="p-4 space-y-3">
        {mockOrders.map((order) => (
          <OrderCard key={order.id} {...order} />
        ))}
      </div>
    </div>
  );
}
