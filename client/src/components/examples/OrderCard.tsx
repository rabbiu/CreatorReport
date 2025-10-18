import OrderCard from '../OrderCard';

export default function OrderCardExample() {
  return (
    <div className="space-y-3 p-4">
      <OrderCard 
        id="1"
        type="deposit"
        amount={5000}
        status="completed"
        date="Oct 18, 2025 10:30 AM"
      />
      <OrderCard 
        id="2"
        type="sell"
        amount={8950}
        status="processing"
        date="Oct 18, 2025 11:15 AM"
        fundType="Pure Funds"
      />
      <OrderCard 
        id="3"
        type="sell"
        amount={4360}
        status="failed"
        date="Oct 17, 2025 03:45 PM"
        fundType="Gaming Funds"
      />
    </div>
  );
}
