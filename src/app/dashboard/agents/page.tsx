import { createClient } from '@/lib/supabase/server';
import { KpiCard } from '@/components/ui/KpiCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { AgentCard } from '@/components/ui/AgentCard';
import { AgentHeartbeat, AgentHandoff } from '@/lib/types';

export default async function AgentFleet() {
  const supabase = await createClient();

  // Fetch all agent heartbeats
  const { data: heartbeats } = await supabase
    .from('agent_heartbeats')
    .select('*')
    .order('updated_at', { ascending: false });

  // Fetch agent handoffs for communication log
  const { data: handoffs } = await supabase
    .from('agent_handoffs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(20);

  // Calculate metrics
  const onlineAgents = heartbeats?.filter((h) => h.status === 'online' || h.status === 'busy').length || 0;
  const totalAgents = heartbeats?.length || 0;
  const avgUptimePercent = heartbeats?.length
    ? Math.round(
        heartbeats.reduce((sum, h) => sum + (h.metrics?.uptime_percent || 0), 0) / heartbeats.length
      )
    : 0;

  const avgErrorRate = heartbeats?.length
    ? (
        heartbeats.reduce((sum, h) => sum + (h.metrics?.error_rate || 0), 0) / heartbeats.length
      ).toFixed(1)
    : '0';

  const totalTasksCompleted = heartbeats?.reduce((sum, h) => sum + h.tasks_completed, 0) || 0;
  const totalTasksPending = heartbeats?.reduce((sum, h) => sum + h.tasks_pending, 0) || 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-forest mb-2">Agent Fleet</h1>
        <p className="text-gray-600">Monitor the 8-agent Vida content operations fleet in real-time</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <KpiCard
          label="Agents Online"
          value={`${onlineAgents}/${totalAgents}`}
          color="sage"
        />
        <KpiCard
          label="Avg Uptime"
          value={`${avgUptimePercent}%`}
          color="forest"
        />
        <KpiCard
          label="Tasks Completed"
          value={totalTasksCompleted}
          color="amber"
        />
        <KpiCard
          label="Avg Error Rate"
          value={`${avgErrorRate}%`}
          color="neutral"
        />
      </div>

      {/* Fleet Status Grid */}
      <div>
        <h2 className="text-2xl font-bold text-forest mb-4">Fleet Status</h2>
        {heartbeats && heartbeats.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {heartbeats.map((agent: AgentHeartbeat) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-cream-dark p-8 text-center text-gray-500">
            No agents reporting
          </div>
        )}
      </div>

      {/* Agent Performance Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
          <h3 className="text-lg font-semibold text-forest mb-4">Status Distribution</h3>
          <div className="space-y-3">
            {[
              { status: 'online', count: heartbeats?.filter((h) => h.status === 'online').length || 0, color: 'bg-green-500' },
              { status: 'busy', count: heartbeats?.filter((h) => h.status === 'busy').length || 0, color: 'bg-blue-500' },
              { status: 'idle', count: heartbeats?.filter((h) => h.status === 'idle').length || 0, color: 'bg-yellow-500' },
              { status: 'offline', count: heartbeats?.filter((h) => h.status === 'offline').length || 0, color: 'bg-gray-500' },
            ].map((item) => (
              <div key={item.status} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                  <span className="text-sm capitalize text-gray-700">{item.status}</span>
                </div>
                <span className="font-semibold text-forest">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
          <h3 className="text-lg font-semibold text-forest mb-4">Workload Distribution</h3>
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-700">Total Tasks Completed</span>
                <span className="font-bold text-forest">{totalTasksCompleted}</span>
              </div>
              <div className="text-xs text-gray-500">
                Avg: {totalTasksCompleted > 0 ? Math.round(totalTasksCompleted / (totalAgents || 1)) : 0}/agent
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-700">Total Tasks Pending</span>
                <span className="font-bold text-amber">{totalTasksPending}</span>
              </div>
              <div className="text-xs text-gray-500">
                Avg: {totalTasksPending > 0 ? Math.round(totalTasksPending / (totalAgents || 1)) : 0}/agent
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
          <h3 className="text-lg font-semibold text-forest mb-4">Health Indicators</h3>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600 mb-1">System Status</p>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-semibold text-green-600">All Systems Nominal</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Last Fleet Update</p>
              <p className="text-sm font-mono text-gray-700">
                {heartbeats?.[0]
                  ? new Date(heartbeats[0].updated_at).toLocaleTimeString()
                  : 'N/A'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Communication Log */}
      <div>
        <h2 className="text-2xl font-bold text-forest mb-4">Agent Handoff Log</h2>
        <div className="bg-white rounded-lg shadow-sm border border-cream-dark overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-cream-dark border-b border-cream-dark">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    From Agent
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    To Agent
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Message
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-dark">
                {handoffs && handoffs.length > 0 ? (
                  handoffs.map((handoff: AgentHandoff) => (
                    <tr key={handoff.id} className="hover:bg-cream transition-colors">
                      <td className="px-6 py-4 text-sm font-mono text-gray-600">
                        {handoff.from_agent_id.substring(0, 8)}
                      </td>
                      <td className="px-6 py-4 text-sm font-mono text-gray-600">
                        {handoff.to_agent_id.substring(0, 8)}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700 max-w-xs truncate">
                        {handoff.message}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {new Date(handoff.created_at).toLocaleTimeString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                      No handoff events
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
