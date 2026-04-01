import { createClient } from '@/lib/supabase/server';
import { KpiCard } from '@/components/ui/KpiCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { VoiceProfile, VoiceReview } from '@/lib/types';

export default async function VoiceBrand() {
  const supabase = await createClient();

  // Fetch active voice profile
  const { data: voiceProfiles } = await supabase
    .from('voice_profiles')
    .select('*')
    .eq('status', 'active')
    .single();

  // Fetch recent voice reviews
  const { data: recentReviews } = await supabase
    .from('voice_reviews')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(10);

  const activeProfile = voiceProfiles as VoiceProfile | null;
  const approvedTerms = activeProfile?.approved_terms?.length || 0;
  const flaggedTerms = activeProfile?.flagged_terms?.length || 0;
  const reviewsApproved = recentReviews?.filter((r) => r.approved).length || 0;
  const avgScore =
    recentReviews && recentReviews.length > 0
      ? Math.round(
          recentReviews.reduce((sum, r) => sum + r.score, 0) / recentReviews.length
        )
      : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-forest mb-2">Voice & Brand</h1>
        <p className="text-gray-600">Maintain consistent brand voice and vocabulary standards</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <KpiCard
          label="Active Profile"
          value={activeProfile?.name || 'Default'}
          color="forest"
        />
        <KpiCard label="Approved Terms" value={approvedTerms} color="sage" />
        <KpiCard label="Flagged Terms" value={flaggedTerms} color="amber" />
        <KpiCard label="Avg Review Score" value={`${avgScore}/100`} color="neutral" />
      </div>

      {/* Voice Profile Card */}
      {activeProfile && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
            <h2 className="text-xl font-bold text-forest mb-4">{activeProfile.name}</h2>
            {activeProfile.description && (
              <p className="text-gray-700 mb-4">{activeProfile.description}</p>
            )}
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Tone</p>
                <p className="text-base text-forest font-semibold capitalize">
                  {activeProfile.tone}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Vocabulary Style</p>
                <p className="text-base text-forest font-semibold capitalize">
                  {activeProfile.vocabulary_style}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
            <h3 className="text-lg font-semibold text-forest mb-4">Content Guidelines</h3>
            {activeProfile.content_guidelines ? (
              <ul className="space-y-2 text-sm text-gray-700">
                {Object.entries(activeProfile.content_guidelines as Record<string, unknown>).map(
                  ([key, value]) => (
                    <li key={key} className="flex items-start">
                      <span className="w-2 h-2 bg-amber rounded-full mr-3 mt-1.5 flex-shrink-0"></span>
                      <span>
                        <strong>{key}:</strong> {String(value)}
                      </span>
                    </li>
                  )
                )}
              </ul>
            ) : (
              <p className="text-gray-500 text-sm">No specific guidelines defined</p>
            )}
          </div>
        </div>
      )}

      {/* Vocabulary Standards */}
      <div>
        <h2 className="text-2xl font-bold text-forest mb-4">Vocabulary Standards</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
            <h3 className="text-lg font-semibold text-green-600 mb-4">Approved Terms</h3>
            {activeProfile?.approved_terms && activeProfile.approved_terms.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {activeProfile.approved_terms.slice(0, 20).map((term, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium"
                  >
                    {term}
                  </span>
                ))}
                {activeProfile.approved_terms.length > 20 && (
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium">
                    +{activeProfile.approved_terms.length - 20} more
                  </span>
                )}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No approved terms</p>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
            <h3 className="text-lg font-semibold text-red-600 mb-4">Flagged Terms</h3>
            {activeProfile?.flagged_terms && activeProfile.flagged_terms.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {activeProfile.flagged_terms.slice(0, 20).map((term, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-red-100 text-red-800 text-xs rounded-full font-medium"
                  >
                    {term}
                  </span>
                ))}
                {activeProfile.flagged_terms.length > 20 && (
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium">
                    +{activeProfile.flagged_terms.length - 20} more
                  </span>
                )}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No flagged terms</p>
            )}
          </div>
        </div>
      </div>

      {/* Recent Voice Reviews */}
      <div>
        <h2 className="text-2xl font-bold text-forest mb-4">Recent Voice Reviews</h2>
        <div className="bg-white rounded-lg shadow-sm border border-cream-dark overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-cream-dark border-b border-cream-dark">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Review ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Score
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Issues Found
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-dark">
                {recentReviews && recentReviews.length > 0 ? (
                  recentReviews.map((review: VoiceReview) => (
                    <tr key={review.id} className="hover:bg-cream transition-colors">
                      <td className="px-6 py-4 text-sm font-mono text-gray-600">
                        {review.id.substring(0, 8)}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`font-bold ${
                            review.score >= 80
                              ? 'text-green-600'
                              : review.score >= 60
                                ? 'text-yellow-600'
                                : 'text-red-600'
                          }`}
                        >
                          {review.score}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge
                          status={review.approved ? 'completed' : 'pending'}
                        />
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {review.issues_found && review.issues_found.length > 0
                          ? review.issues_found.slice(0, 2).join(', ')
                          : 'None'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {new Date(review.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                      No reviews yet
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
