import { ContentPackage } from '@/lib/types';
import { StatusBadge } from './StatusBadge';
import { PlatformIcon } from './PlatformIcon';

interface ContentCardProps {
  content: ContentPackage;
  draggable?: boolean;
  onDragStart?: (e: React.DragEvent) => void;
}

export const ContentCard: React.FC<ContentCardProps> = ({
  content,
  draggable = false,
  onDragStart,
}) => {
  const truncateText = (text: string, length: number) => {
    return text.length > length ? text.substring(0, length) + '...' : text;
  };

  return (
    <div
      draggable={draggable}
      onDragStart={onDragStart}
      className="bg-white rounded-lg shadow-sm p-4 border border-cream-dark hover:shadow-md transition-all cursor-grab active:cursor-grabbing"
    >
      <div className="mb-3">
        <StatusBadge status={content.pipeline_stage} />
      </div>

      <h4 className="font-semibold text-forest mb-2">
        {truncateText(content.title, 40)}
      </h4>

      {content.description && (
        <p className="text-xs text-gray-600 mb-3">
          {truncateText(content.description, 60)}
        </p>
      )}

      <div className="flex items-center justify-between mb-3">
        <span className="text-xs bg-cream text-gray-700 px-2 py-1 rounded">
          {content.format}
        </span>
        <span className="text-xs text-gray-500">{content.content_type}</span>
      </div>

      {content.platform_targets && content.platform_targets.length > 0 && (
        <div className="flex gap-2 mb-3">
          {content.platform_targets.map((platform) => (
            <div key={platform} className="w-5 h-5 text-sage-light">
              <PlatformIcon platform={platform} size="sm" />
            </div>
          ))}
        </div>
      )}

      {content.scheduled_at && (
        <p className="text-xs text-gray-500 border-t border-cream-dark pt-2">
          Scheduled: {new Date(content.scheduled_at).toLocaleDateString()}
        </p>
      )}
    </div>
  );
};
