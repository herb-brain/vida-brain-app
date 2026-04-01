import { createClient } from '@/lib/supabase/server';
import { KpiCard } from '@/components/ui/KpiCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ContentCard } from '@/components/ui/ContentCard';
import { ContentPackage } from '@/lib/types';

export default async function ContentPipeline() {
  const supabase = await createClient();

  // Fetch all content packages
  const { data: contentPackages } = await supabase
    .from('content_packages')
    .select('*')
    .order('created_at', { ascending: false });

  // Calculate statistics
  const byStage = {
    draft: contentPackages?.filter((c) => c.pipeline_stage === 'draft').length || 0,
    review: contentPackages?.filter((c) => c.pipeline_stage === 'review').length || 0,
    scheduled: contentPackages?.filter((c) => c.pipeline_stage === 'scheduled').length || 0,
    published: contentPackages?.filter((c) => c.pipeline_stage === 'published').length || 0,
  };

  const byFormat = {
    'long-form': contentPackages?.filter((c) => c.format === 'long-form').length || 0,
    'short-form': contentPackages?.filter((c) => c.format === 'short-form').length || 0,
    snippet: contentPackages?.filter((c) => c.format === 'snippet').length || 0,
  };

  const stageOrder = ['draft', 'review', 'scheduled', 'published'];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-forest mb-2">Content Pipeline</h1>
        <p className="text-gray-600">Manage content through draft, review, scheduling, and publishing stages</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <KpiCard label="In Draft" value={byStage.draft} color="neutral" />
        <KpiCard label="In Review" value={byStage.review} color="sage" />
        <KpiCard label="Scheduled" value={byStage.scheduled} color="amber" />
        <KpiCard label="Published" value={byStage.published} color="forest" />
      </div>

      {/* Kanban Board */}
      <div>
        <h2 className="text-2xl font-bold text-forest mb-4">Kanban Board</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stageOrder.map((stage) => {
            const stageContent = contentPackages?.filter(
              (c) => c.pipeline_stage === stage && c.status === 'active'
            ) || [];
            return (
              <div
                key={stage}
                className="bg-cream rounded-lg p-4 border border-cream-dark"
              >
                <h3 className="font-semibold text-forest mb-4 capitalize">
                  {stage}
                  <span className="text-sm text-gray-500 ml-2">({stageContent.length})</span>
                </h3>
                <div className="space-y-3 min-h-96">
                  {stageContent.length > 0 ? (
                    stageContent.map((content: ContentPackage) => (
                      <ContentCard key={content.id} content={content} />
                    ))
                  ) : (
                    <div className="text-center text-gray-400 text-sm py-8">
                      No content
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Content Format Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
          <h3 className="text-lg font-semibold text-forest mb-4">By Format</h3>
          <div className="space-y-3">
            {Object.entries(byFormat).map(([format, count]) => (
              <div key={format}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm capitalize text-gray-700">{format}</span>
                  <span className="font-semibold text-forest">{count}</span>
                </div>
                <div className="w-full bg-cream rounded-full h-2">
                  <div
                    className="bg-amber h-2 rounded-full transition-all"
                    style={{
                      width: `${contentPackages && contentPackages.length > 0 ? (count / contentPackages.length) * 100 : 0}%`,
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
          <h3 className="text-lg font-semibold text-forest mb-4">Quality Gate</h3>
          <div className="space-y-3">
            <p className="text-sm text-gray-600">Content undergoes review at each stage to ensure quality and brand alignment.</p>
            <ul className="text-xs text-gray-700 space-y-2">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Draft review complete
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                Brand voice check
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-amber rounded-full mr-2"></span>
                Scheduling approval
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
          <h3 className="text-lg font-semibold text-forest mb-4">Pipeline Velocity</h3>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600 mb-2">Avg time in pipeline</p>
              <p className="text-2xl font-bold text-amber">3.2 days</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Content/day throughput</p>
              <p className="text-2xl font-bold text-sage">8.4</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
