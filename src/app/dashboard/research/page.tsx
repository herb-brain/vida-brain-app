import { createClient } from '@/lib/supabase/server';
import { KpiCard } from '@/components/ui/KpiCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { AgentTask } from '@/lib/types';

export default async function ResearchHub() {
  const supabase = await createClient();

  // Fetch research tasks
  const { data: researchTasks } = await supabase
    .from('agent_tasks')
    .select('*')
    .eq('task_type', 'research')
    .order('assigned_at', { ascending: false });

  // Fetch research evidence counts
  const { data: evidence } = await supabase
    .from('research_evidence')
    .select('grade');

  // Count evidence by grade
  const gradeA = evidence?.filter((e) => e.grade === 'A').length || 0;
  const gradeB = evidence?.filter((e) => e.grade === 'B').length || 0;
  const gradeC = evidence?.filter((e) => e.grade === 'C').length || 0;

  // Calculate KPIs
  const totalResearch = researchTasks?.length || 0;
  const completedResearch = researchTasks?.filter((t) => t.status === 'completed').length || 0;
  const totalEvidence = evidence?.length || 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-forest mb-2">Research Hub</h1>
        <p className="text-gray-600">Evidence gathering and research task management</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <KpiCard
          label="Total Research Tasks"
          value={totalResearch}
          color="sage"
        />
        <KpiCard
          label="Completed"
          value={completedResearch}
          color="forest"
        />
        <KpiCard
          label="Total Evidence Items"
          value={totalEvidence}
          color="amber"
        />
        <KpiCard
          label="Success Rate"
          value={`${Math.round((completedResearch / (totalResearch || 1)) * 100)}%`}
          color="neutral"
        />
      </div>

      {/* Evidence Grading */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
          <h3 className="text-lg font-semibold text-forest mb-4">Evidence by Grade</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Grade A</span>
                <span className="text-lg font-bold text-green-600">{gradeA}</span>
              </div>
              <div className="w-full bg-cream rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{
                    width: `${totalEvidence > 0 ? (gradeA / totalEvidence) * 100 : 0}%`,
                  }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Grade B</span>
                <span className="text-lg font-bold text-yellow-600">{gradeB}</span>
              </div>
              <div className="w-full bg-cream rounded-full h-2">
                <div
                  className="bg-yellow-500 h-2 rounded-full transition-all"
                  style={{
                    width: `${totalEvidence > 0 ? (gradeB / totalEvidence) * 100 : 0}%`,
                  }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Grade C</span>
                <span className="text-lg font-bold text-orange-600">{gradeC}</span>
              </div>
              <div className="w-full bg-cream rounded-full h-2">
                <div
                  className="bg-orange-500 h-2 rounded-full transition-all"
                  style={{
                    width: `${totalEvidence > 0 ? (gradeC / totalEvidence) * 100 : 0}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Research Queue */}
      <div>
        <h2 className="text-2xl font-bold text-forest mb-4">Research Queue</h2>
        <div className="bg-white rounded-lg shadow-sm border border-cream-dark overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-cream-dark border-b border-cream-dark">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">Agent ID</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">Priority</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">Assigned</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-dark">
                {researchTasks && researchTasks.length > 0 ? (
                  researchTasks.map((task: AgentTask) => (
                    <tr key={task.id} className="hover:bg-cream transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-forest">
                        {task.title}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {task.agent_id.substring(0, 8)}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-sm font-medium ${task.priority > 7 ? 'text-red-600' : task.priority > 4 ? 'text-yellow-600' : 'text-green-600'}`}>
                          P{task.priority}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={task.status} />
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {new Date(task.assigned_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                      No research tasks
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
