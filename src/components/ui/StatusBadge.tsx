interface StatusBadgeProps {
  status: string;
  tier?: string;
  variant?: 'default' | 'outline';
}

const statusStyles: Record<string, { bg: string; text: string }> = {
  online: { bg: 'bg-green-100', text: 'text-green-800' },
  offline: { bg: 'bg-gray-100', text: 'text-gray-800' },
  idle: { bg: 'bg-yellow-100', text: 'text-yellow-800' },
  busy: { bg: 'bg-blue-100', text: 'text-blue-800' },
  active: { bg: 'bg-green-100', text: 'text-green-800' },
  pending: { bg: 'bg-yellow-100', text: 'text-yellow-800' },
  in_progress: { bg: 'bg-blue-100', text: 'text-blue-800' },
  completed: { bg: 'bg-green-100', text: 'text-green-800' },
  failed: { bg: 'bg-red-100', text: 'text-red-800' },
  draft: { bg: 'bg-gray-100', text: 'text-gray-800' },
  scheduled: { bg: 'bg-purple-100', text: 'text-purple-800' },
  published: { bg: 'bg-green-100', text: 'text-green-800' },
  archived: { bg: 'bg-gray-200', text: 'text-gray-700' },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  tier,
  variant = 'default',
}) => {
  const displayText = tier || status.replace(/_/g, ' ').charAt(0).toUpperCase() + status.slice(1).replace(/_/g, ' ');
  const styles = statusStyles[status] || statusStyles.pending;

  if (variant === 'outline') {
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles.text} border-current border-opacity-30`}>
        {displayText}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles.bg} ${styles.text}`}>
      {displayText}
    </span>
  );
};
