import { createClient } from '@/lib/supabase/server';
import { KpiCard } from '@/components/ui/KpiCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { PipelineChart } from '@/components/ui/PipelineChart';
import { AgentCard } from '@/components/ui/AgentCard';
import { AgentHeartbeat, ContentPackage } from '@/lib/types';

export default async function MissionControl() {
  const supabase = await createClient();

  // Fetch pipeline statistics
  const { data: contentPackages } = await supabase
    .from('content_packages')
    .select('pipeline_stage, status')
    .eq('status', 'active');

  // Fetch agent heartbeats
  const { data: heartbeats } = await supabase
    .from('agent_heartbeats')
    .select('*')
    .order('updated_at', { ascending: false });

  // Fetch agent tasks statistics
  const { data: agentTasks } = await supabase
    .from('agent_tasks')
    .select('status, agent_id');

  // Fetch recent content
  const { data: recentContent } = await supabase
    .from('content_packages')
    .select('*')
    .eq('status', 'active')
    .order('updated_at', { ascending: false })
    .limit(5);

  // Calculate KPI metrics
  const totalContent = contentPackages?.length || 0;
  const draftContent = contentPackages?.filter((c) => c.pipeline_stage === 'draft').length || 0;
  const scheduledContent = contentPackages?.filter((c) => c.pipeline_stage === 'scheduled').length || 0;
  const publishedContent = contentPackages?.filter((c) => c.pipeline_stage === 'published').length || 0;

  const onlineAgents = heartbeats?.filter((h) => h.status === 'online' || h.status === 'busy').length || 0;
  const totalAgents = heartbeats?.length || 0;

  const tasksCompleted = agentTasks?.filter((t) => t.status === 'completed').length || 0;
  const tasksFailed = agentTasks?.filter((t) => t.status === 'failed').length || 0;
  const tasksPending = agentTasks?.filter((t) => t.status === 'pending' || t.status === 'in_progress').length || 0;

  // Chart data for pipeline
  const stages = ['Draft', 'Review', 'Scheduled', 'Published'];
  const stageCounts = [
    contentPackages?.filter((c) => c.pipeline_stage === 'draft').length || 0,
    contentPackages?.filter((c) => c.pipeline_stage === 'review').length || 0,
    contentPackages?.filter((c) => c.pipeline_stage === 'scheduled').length || 0,
    contentPackages?.filter((c) => c.pipeline_stage === 'published').length || 0,
  ];

  const chartData = {
    labels: stages,
    datasets: [
      {
        label: 'Content Items',
        data: stageCounts,
        backgroundColor: '#D4A574',
        borderColor: '#1B4332',
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-forest mb-2">Mission Control</h1>
        <p className="text-gray-600">Real-time operational dashboard for the Vida 8-agent content fleet</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard
          label="Active Content"
          value={totalContent}
          color="amber"
          trend={5}
        />
        <KpiCard
          label="Agents Online"
          value={`${onlineAgents}/${totalAgents}`}
          color="sage"
        />
        <KpiCard
          label="Tasks Pending"
          value={tasksPending}
          color="forest"
        />
        <KpiCard
          label="Task Success Rate"
          value={`${Math.round((tasksCompleted / (tasksCompleted + tasksFailed + tasksPending)) * 100)}%`}
          color="neutral"
        />
      </div>

      {/* Pipeline Flow Chart */}
      <div>
        <h2 className="text-2xl font-bold text-forest mb-4">Content Pipeline Flow</h2>
        <PipelineChart data={chartData} height={300} />
      </div>

      {/* Active Pipeline Items Table */}
      <div>
        <h2 className="text-2xl font-bold text-forest mb-4">Active Content Items</h2>
        <div className="bg-white rounded-lg shadow-sm border border-cream-dark overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-cream-dark border-b border-cream-dark">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">Stage</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-dark">
                {recentContent && recentContent.length > 0 ? (
                  recentContent.map((content: ContentPackage) => (
                    <tr key={content.id} className="hover:bg-cream transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-forest">
                        {content.title}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {content.content_type}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={content.pipeline_stage} />
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {new Date(content.updated_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                      No active content
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Agent Fleet Status Grid */}
      <div>
        <h2 className="text-2xl font-bold text-forest mb-4">Agent Fleet Status</h2>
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
    </div>
  );
}
