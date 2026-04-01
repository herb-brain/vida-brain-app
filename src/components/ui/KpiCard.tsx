interface KpiCardProps {
  label: string;
  value: string | number;
  trend?: number;
  icon?: React.ReactNode;
  color?: 'amber' | 'sage' | 'forest' | 'neutral';
}

const colorMap = {
  amber: 'bg-amber bg-opacity-10 text-amber',
  sage: 'bg-sage bg-opacity-10 text-sage',
  forest: 'bg-forest bg-opacity-10 text-forest',
  neutral: 'bg-gray-100 text-gray-800',
};

export const KpiCard: React.FC<KpiCardProps> = ({
  label,
  value,
  trend,
  icon,
  color = 'neutral',
}) => {
  const bgColor = colorMap[color];
  const trendColor = trend ? (trend > 0 ? 'text-green-600' : 'text-red-600') : '';

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-600 text-sm font-medium mb-1">{label}</p>
          <p className="text-3xl font-bold text-forest">{value}</p>
          {trend !== undefined && (
            <p className={`text-xs mt-2 ${trendColor}`}>
              {trend > 0 ? '+' : ''}{trend}% from last period
            </p>
          )}
        </div>
        {icon && <div className={`${bgColor} p-3 rounded-lg`}>{icon}</div>}
      </div>
    </div>
  );
};
