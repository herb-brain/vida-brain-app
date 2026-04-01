import { createClient } from '@/lib/supabase/server';
import { KpiCard } from '@/components/ui/KpiCard';
import { ScheduleSlot } from '@/lib/types';

export default async function ScheduleCalendar() {
  const supabase = await createClient();

  // Fetch all schedule slots
  const { data: scheduleSlots } = await supabase
    .from('schedule_slots')
    .select('*')
    .order('day_of_week, time_of_day');

  // Fetch publishing schedules
  const { data: schedules } = await supabase
    .from('publishing_schedule')
    .select('*')
    .eq('status', 'active');

  // Calculate metrics
  const totalSlots = scheduleSlots?.length || 0;
  const availableSlots = scheduleSlots?.filter((s) => s.status === 'available').length || 0;
  const reservedSlots = scheduleSlots?.filter((s) => s.status === 'reserved').length || 0;
  const publishedSlots = scheduleSlots?.filter((s) => s.status === 'published').length || 0;

  const activePlan = schedules?.[0];

  // Group slots by day of week
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const slotsByDay: Record<number, ScheduleSlot[]> = {};

  scheduleSlots?.forEach((slot: ScheduleSlot) => {
    if (!slotsByDay[slot.day_of_week]) {
      slotsByDay[slot.day_of_week] = [];
    }
    slotsByDay[slot.day_of_week].push(slot);
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-forest mb-2">Schedule & Calendar</h1>
        <p className="text-gray-600">Manage publishing cadence and scheduling slots</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <KpiCard
          label="Total Slots"
          value={totalSlots}
          color="sage"
        />
        <KpiCard
          label="Available"
          value={availableSlots}
          color="amber"
        />
        <KpiCard
          label="Reserved"
          value={reservedSlots}
          color="forest"
        />
        <KpiCard
          label="Published"
          value={publishedSlots}
          color="neutral"
        />
      </div>

      {/* Active Schedules */}
      {activePlan && (
        <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
          <h2 className="text-2xl font-bold text-forest mb-4">Active Publishing Plan</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Plan Name</p>
              <p className="text-xl font-bold text-forest">{activePlan.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Cadence</p>
              <p className="text-xl font-bold text-amber capitalize">{activePlan.cadence}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Status</p>
              <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                Active
              </div>
            </div>
          </div>
          {activePlan.description && (
            <p className="text-gray-700 mt-4 pt-4 border-t border-cream-dark">
              {activePlan.description}
            </p>
          )}
        </div>
      )}

      {/* Weekly Schedule Grid */}
      <div>
        <h2 className="text-2xl font-bold text-forest mb-4">Weekly Publishing Schedule</h2>
        <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
          {days.map((day, dayIndex) => {
            const daySlots = slotsByDay[dayIndex] || [];
            return (
              <div
                key={day}
                className="bg-white rounded-lg shadow-sm border border-cream-dark p-4"
              >
                <h3 className="font-bold text-forest mb-3">{day}</h3>
                <div className="space-y-2">
                  {daySlots.length > 0 ? (
                    daySlots.map((slot: ScheduleSlot) => (
                      <div
                        key={slot.id}
                        className={`p-2 rounded text-xs font-medium ${
                          slot.status === 'available'
                            ? 'bg-green-100 text-green-800'
                            : slot.status === 'reserved'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        <p className="font-semibold">{slot.time_of_day}</p>
                        <p className="capitalize">{slot.platform}</p>
                        <p className="text-xs mt-1">{slot.slot_type}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-400 text-xs text-center py-4">No slots</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Schedule Slot Details Table */}
      <div>
        <h2 className="text-2xl font-bold text-forest mb-4">All Schedule Slots</h2>
        <div className="bg-white rounded-lg shadow-sm border border-cream-dark overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-cream-dark border-b border-cream-dark">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Day
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Platform
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-forest">
                    Content
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-dark">
                {scheduleSlots && scheduleSlots.length > 0 ? (
                  scheduleSlots.map((slot: ScheduleSlot) => {
                    const dayName = days[slot.day_of_week];
                    return (
                      <tr key={slot.id} className="hover:bg-cream transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-forest">
                          {dayName}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {slot.time_of_day}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 capitalize">
                          {slot.platform}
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
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {slot.content_package_id
                            ? slot.content_package_id.substring(0, 8)
                            : 'Unassigned'}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                      No schedule slots configured
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Cadence Tracking */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
          <h3 className="text-lg font-semibold text-forest mb-4">Publishing Velocity</h3>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600 mb-1">Posts/Day</p>
              <p className="text-3xl font-bold text-amber">8.4</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Posts/Week</p>
              <p className="text-3xl font-bold text-sage">58.8</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-cream-dark">
          <h3 className="text-lg font-semibold text-forest mb-4">Upcoming Week</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Scheduled posts</span>
              <span className="font-bold text-forest">42</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Open slots</span>
              <span className="font-bold text-amber">16</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Capacity used</span>
              <span className="font-bold text-sage">72.4%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
