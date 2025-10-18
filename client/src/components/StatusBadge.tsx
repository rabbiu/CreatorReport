import { Badge } from './ui/badge';

interface StatusBadgeProps {
  status: 'processing' | 'completed' | 'failed';
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const variants = {
    processing: { bg: 'bg-chart-3/20', text: 'text-chart-3', label: 'Processing' },
    completed: { bg: 'bg-chart-1/20', text: 'text-chart-1', label: 'Completed' },
    failed: { bg: 'bg-destructive/20', text: 'text-destructive', label: 'Failed' },
  };

  const variant = variants[status];

  return (
    <Badge 
      className={`${variant.bg} ${variant.text} border-0`}
      data-testid={`status-${status}`}
    >
      {variant.label}
    </Badge>
  );
}
