import { createClient } from '@/lib/supabase/server';
import { KpiCard } from '@/components/ui/KpiCard';
import { PlatformIcon } from '@/components/ui/PlatformIcon';
import { ScheduleSlot } from '@/lib/types';

const PLATFORMS = [
  { name: 'Twitter', id: 'twitter', color: 'text-blue-400' },
  { name: 'Instagram', id: 'instagram', color: 'text-pink-600' },
  { name: 'Facebook', id: 'facebook', color: 'text-blue-600' },
  { name: 'TikTok', id: 'tiktok', color: 'text-black' },
  { name: 'Bluesky', id: 'bluesky', color: 'text-blue-500' },
  { name: 'YouTube', id: 'youtube', color: 'text-red-600' },
  { name: 'Pinterest', id: 'pinterest', color: 'text-red-700' },
];

export default async function SocialCommand() {
  const supabase = await createClient();

  // Fetch publishing schedule
  const { data: scheduleSlots } = await supabase
    .from('schedule_slots')
    .select('*')
    .eq('status', 'available')
    .order('day_of_week, time_of_day');

  // Count slots by platform
  const platformSlots: Record<string, number> = {};
  scheduleSlots?.forEach((slot: ScheduleSlot) => {
    platformSlots[slot.platform] = (platformSlots[slot.platform] || 0) + 1;
  });

  // Fetch publications
  const { data: publications } = await supabase
    .from('platform_publications')
    .select('*')
    .order('published_at', { ascending: false })
    .limit(10);

  const totalSlots = scheduleSlots?.length || 0;
  const reservedSlots = scheduleSlots?.filter((s: ScheduleSlot) => s.status === 'reserved').length || 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-forest mb-2">Social Command</h1>
        <p className="text-gray-600">Manage publishing across 7 social platforms</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <KpiCard label="Total Platforms" value={7} color="amber" />
        <KpiCard label="Available Slots" value={totalSlots} color="sage" />
        <KpiCard label="Reserved Slots" value={reservedSlots} color="forest" />
        <KpiCard label="This Week Posts" value={publications?.length || 0} color="neutral" />
      </div>

      {/* Platform Grid */}
      <div>
        <h2 className="text-2xl font-bold text-forest mb-4">Platform Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PLATFORMS.map((platform) => (
            <div
              key={platform.id}
              className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-forest">{platform.name}</h3>
                <div className={`w-6 h-6 ${platform.color}`}>
                  <PlatformIcon platform={platform.id} size="md" />
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-cream rounded p-3">
                  <p className="text-xs text-gray-600 mb-1">Available Slots</p>
                  <p className="text-2xl font-bold text-amber">
                    {platformSlots[platform.id] || 0}
                  </p>
                </div>
                <button className="w-full px-3 py-2 text-sm text-forest hover:bg-cream font-medium rounded-lg transition-colors border border-cream-dark">
                  Configure
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Publishing Schedule */}
      <div>
        <h2 className="text-2xl font-bold text-forest mb-4">Weekly Publishing Schedule</h2>
        <div className="bg-white rounded-lg shadow-sm border border-cream-dark overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-cream-dark border-b border-cream-dark">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Platform
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Day
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-dark">
                {scheduleSlots && scheduleSlots.length > 0 ? (
                  scheduleSlots.slice(0, 15).map((slot: ScheduleSlot) => {
                    const days = [
                      'Sunday',
                      'Monday',
                      'Tuesday',
                      'Wednesday',
                      'Thursday',
                      'Friday',
                      'Saturday',
                    ];
                    return (
                      <tr key={slot.id} className="hover:bg-cream transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-forest capitalize">
                          {slot.platform}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {days[slot.day_of_week]}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {slot.time_of_day}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 capitalize">
                          {slot.slot_type}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex px-2 py-1 text-xs rounded-full font-medium ${
                              slot.status === 'available'
                                ? 'bg-green-100 text-green-800'
                                : slot.status === 'reserved'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {slot.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                      No schedule slots configured
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent Publications */}
      <div>
        <h2 className="text-2xl font-bold text-forest mb-4">Recent Publications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {publications && publications.length > 0 ? (
            publications.map((pub: any) => (
              <div
                key={pub.id}
                className="bg-white rounded-lg shadow-sm p-4 border border-cream-dark"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-6 h-6 text-sage-light`}>
                    <PlatformIcon platform={pub.platform} size="md" />
                  </div>
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      pub.status === 'published'
                        ? 'bg-green-100 text-green-800'
                        : pub.status === 'scheduled'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {pub.status}
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-600 mb-2 capitalize">
                  {pub.platform}
                </p>
                {pub.engagement_metrics && (
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {pub.engagement_metrics.likes && (
                      <div>
                        <p className="text-gray-500">Likes</p>
                        <p className="font-bold text-forest">
                          {pub.engagement_metrics.likes}
                        </p>
                      </div>
                    )}
                    {pub.engagement_metrics.comments && (
                      <div>
                        <p className="text-gray-500">Comments</p>
                        <p className="font-bold text-forest">
                          {pub.engagement_metrics.comments}
                        </p>
                      </div>
                    )}
                  </div>
                )}
                {pub.published_at && (
                  <p className="text-xs text-gray-400 mt-3 pt-3 border-t border-cream-dark">
                    {new Date(pub.published_at).toLocaleDateString()}
                  </p>
                )}
              </div>
            ))
          ) : (
            <div className="col-span-2 text-center py-8 text-gray-500">
              No recent publications
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
