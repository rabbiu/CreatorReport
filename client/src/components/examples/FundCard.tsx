import FundCard from '../FundCard';

export default function FundCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      <FundCard name="Pure Funds" rate={89.50} change24h={2.45} />
      <FundCard name="Mix Funds" rate={87.20} change24h={-1.23} />
      <FundCard name="Gaming Funds" rate={88.75} change24h={0.89} />
    </div>
  );
}
