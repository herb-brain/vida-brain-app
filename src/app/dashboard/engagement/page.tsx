import { createClient } from '@/lib/supabase/server';
import { KpiCard } from '@/components/ui/KpiCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { PlatformIcon } from '@/components/ui/PlatformIcon';
import { SocialResponse } from '@/lib/types';

export default async function EngagementMonitor() {
  const supabase = await createClient();

  // Fetch social responses
  const { data: responses } = await supabase
    .from('social_responses')
    .select('*')
    .order('created_at', { ascending: false });

  // Calculate sentiment distribution
  const sentiments = {
    positive: responses?.filter((r) => r.sentiment === 'positive').length || 0,
    neutral: responses?.filter((r) => r.sentiment === 'neutral').length || 0,
    negative: responses?.filter((r) => r.sentiment === 'negative').length || 0,
  };

  // Escalations
  const escalations = responses?.filter((r) => r.requires_escalation) || [];
  const pendingResponses = responses?.filter((r) => r.status === 'pending') || [];

  const totalResponses = responses?.length || 0;
  const responseRate = totalResponses > 0 ? Math.round(
    ((totalResponses - pendingResponses.length) / totalResponses) * 100
  ) : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-forest mb-2">Engagement Monitor</h1>
        <p className="text-gray-600">Track social responses and escalation queue</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <KpiCard
          label="Total Responses"
          value={totalResponses}
          color="sage"
        />
        <KpiCard
          label="Response Rate"
          value={`${responseRate}%`}
          color="amber"
        />
        <KpiCard
          label="Escalations"
          value={escalations.length}
          color="forest"
          trend={escalations.length > 5 ? -10 : 5}
        />
        <KpiCard
          label="Pending Responses"
          value={pendingResponses.length}
          color="neutral"
        />
      </div>

      {/* Sentiment Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
          <h3 className="text-lg font-semibold text-forest mb-4">Sentiment Distribution</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Positive</span>
                <span className="text-lg font-bold text-green-600">{sentiments.positive}</span>
              </div>
              <div className="w-full bg-cream rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{
                    width: `${totalResponses > 0 ? (sentiments.positive / totalResponses) * 100 : 0}%`,
                  }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Neutral</span>
                <span className="text-lg font-bold text-gray-600">{sentiments.neutral}</span>
              </div>
              <div className="w-full bg-cream rounded-full h-2">
                <div
                  className="bg-gray-500 h-2 rounded-full transition-all"
                  style={{
                    width: `${totalResponses > 0 ? (sentiments.neutral / totalResponses) * 100 : 0}%`,
                  }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Negative</span>
                <span className="text-lg font-bold text-red-600">{sentiments.negative}</span>
              </div>
              <div className="w-full bg-cream rounded-full h-2">
                <div
                  className="bg-red-500 h-2 rounded-full transition-all"
                  style={{
                    width: `${totalResponses > 0 ? (sentiments.negative / totalResponses) * 100 : 0}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
          <h3 className="text-lg font-semibold text-forest mb-4">Engagement Metrics</h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Avg Response Time</p>
              <p className="text-2xl font-bold text-amber">4.2 hrs</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Resolution Rate</p>
              <p className="text-2xl font-bold text-sage">87%</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">User Satisfaction</p>
              <p className="text-2xl font-bold text-green-600">4.6/5</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
          <h3 className="text-lg font-semibold text-forest mb-4">Platform Breakdown</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 text-blue-400">
                  <PlatformIcon platform="twitter" size="sm" />
                </div>
                <span>Twitter</span>
              </div>
              <span className="font-semibold">{responses?.filter(r => r.platform === 'twitter').length || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 text-pink-600">
                  <PlatformIcon platform="instagram" size="sm" />
                </div>
                <span>Instagram</span>
              </div>
              <span className="font-semibold">{responses?.filter(r => r.platform === 'instagram').length || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 text-blue-600">
                  <PlatformIcon platform="facebook" size="sm" />
                </div>
                <span>Facebook</span>
              </div>
              <span className="font-semibold">{responses?.filter(r => r.platform === 'facebook').length || 0}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Escalation Queue */}
      {escalations.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-forest mb-4">
            Escalation Queue ({escalations.length})
          </h2>
          <div className="bg-white rounded-lg shadow-sm border border-cream-dark overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-red-50 border-b border-cream-dark">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-red-800">
                      Platform
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-red-800">
                      From User
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-red-800">
                      Reason
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-red-800">
                      Sentiment
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-red-800">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-dark">
                  {escalations.map((response: SocialResponse) => (
                    <tr key={response.id} className="hover:bg-red-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-forest capitalize">
                        {response.platform}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {response.responder_handle}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {response.escalation_reason || 'Requires attention'}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex px-2 py-1 text-xs rounded-full font-medium ${
                            response.sentiment === 'negative'
                              ? 'bg-red-100 text-red-800'
                              : response.sentiment === 'positive'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {response.sentiment}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={response.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* All Social Responses */}
      <div>
        <h2 className="text-2xl font-bold text-forest mb-4">All Responses</h2>
        <div className="bg-white rounded-lg shadow-sm border border-cream-dark overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-cream-dark border-b border-cream-dark">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Platform
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    From
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Response Text
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Sentiment
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-dark">
                {responses && responses.length > 0 ? (
                  responses.slice(0, 15).map((response: SocialResponse) => (
                    <tr key={response.id} className="hover:bg-cream transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-forest capitalize">
                        {response.platform}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {response.responder_handle}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700 max-w-xs truncate">
                        {response.response_text}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`text-xs font-medium px-2 py-1 rounded-full ${
                            response.sentiment === 'positive'
                              ? 'bg-green-100 text-green-800'
                              : response.sentiment === 'negative'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {response.sentiment}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={response.status} />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                      No responses yet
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
