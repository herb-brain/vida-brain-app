import { AgentHeartbeat } from '@/lib/types';
import { StatusBadge } from './StatusBadge';

interface AgentCardProps {
  agent: AgentHeartbeat;
}

export const AgentCard: React.FC<AgentCardProps> = ({ agent }) => {
  const isOnline = agent.status === 'online' || agent.status === 'busy';

  return (
    <div className="bg-white rounded-lg shadow-sm p-5 border border-cream-dark hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-forest mb-1">{agent.agent_name}</h3>
          <StatusBadge status={agent.status} />
        </div>
        <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-cream rounded p-3">
          <p className="text-xs text-gray-600 mb-1">Tasks Completed</p>
          <p className="text-lg font-bold text-forest">{agent.tasks_completed}</p>
        </div>
        <div className="bg-cream rounded p-3">
          <p className="text-xs text-gray-600 mb-1">Pending Tasks</p>
          <p className="text-lg font-bold text-amber">{agent.tasks_pending}</p>
        </div>
      </div>

      {agent.metrics && (
        <div className="mt-4 pt-4 border-t border-cream-dark">
          {agent.metrics.uptime_percent !== undefined && (
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-600">Uptime</span>
              <span className="text-xs font-semibold text-forest">
                {Math.round(agent.metrics.uptime_percent)}%
              </span>
            </div>
          )}
          {agent.metrics.error_rate !== undefined && (
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Error Rate</span>
              <span className={`text-xs font-semibold ${agent.metrics.error_rate > 5 ? 'text-red-600' : 'text-green-600'}`}>
                {agent.metrics.error_rate.toFixed(1)}%
              </span>
            </div>
          )}
        </div>
      )}

      <p className="text-xs text-gray-500 mt-4 pt-4 border-t border-cream-dark">
        Last activity: {new Date(agent.last_activity).toLocaleTimeString()}
      </p>
    </div>
  );
};
