'use client';

import { useState } from 'react';
import Card from '@/components/Card';
import Button from '@/components/Button';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

type ShiftType = 'day' | 'night';

interface ShiftSummary {
  day: string;
  dayShift: number;
  nightShift: number;
}

const weeklyShiftData: ShiftSummary[] = [
  { day: 'Mon', dayShift: 1, nightShift: 1 },
  { day: 'Tue', dayShift: 1, nightShift: 0 },
  { day: 'Wed', dayShift: 0, nightShift: 1 },
  { day: 'Thu', dayShift: 1, nightShift: 1 },
  { day: 'Fri', dayShift: 1, nightShift: 0 },
  { day: 'Sat', dayShift: 0, nightShift: 1 },
  { day: 'Sun', dayShift: 1, nightShift: 0 }
];

const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1);

export default function AttendancePage() {
  const [selectedShift, setSelectedShift] = useState<ShiftType>('day');

  const totalDayShifts = weeklyShiftData.reduce((sum, d) => sum + d.dayShift, 0);
  const totalNightShifts = weeklyShiftData.reduce((sum, d) => sum + d.nightShift, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Attendance & Shift Time</h1>
          <p className="text-gray-600 mt-1">
            Quick overview of day / night shifts and monthly presence for the nursing team.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={selectedShift === 'day' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setSelectedShift('day')}
          >
            Day Shift
          </Button>
          <Button
            variant={selectedShift === 'night' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setSelectedShift('night')}
          >
            Night Shift
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly summary chart */}
        <Card className="lg:col-span-2 bg-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Weekly Shift Overview</h2>
              <p className="text-xs text-gray-500">
                Number of day and night shifts completed in the current week.
              </p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyShiftData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#6b7280" />
                <YAxis
                  allowDecimals={false}
                  stroke="#6b7280"
                  tickFormatter={(value) => `${value}`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: 8,
                    border: '1px solid #e5e7eb'
                  }}
                />
                <Bar dataKey="dayShift" name="Day" fill="#0297A7" radius={[4, 4, 0, 0]} />
                <Bar dataKey="nightShift" name="Night" fill="#5CC5C3" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Summary cards */}
        <div className="space-y-4">
          <Card className="bg-white">
            <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">
              This Week
            </p>
            <p className="text-sm text-gray-600 mb-2">Shifts Completed</p>
            <div className="flex items-center gap-6">
              <div>
                <p className="text-xs text-gray-500">Day Shifts</p>
                <p className="text-2xl font-bold text-gray-800">{totalDayShifts}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Night Shifts</p>
                <p className="text-2xl font-bold text-gray-800">{totalNightShifts}</p>
              </div>
            </div>
          </Card>

          <Card className="bg-white">
            <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">
              Current Focus
            </p>
            <p className="text-sm text-gray-700 mb-2">
              {selectedShift === 'day'
                ? 'Day shift: Ward rounds, medication administration, and planned procedures.'
                : 'Night shift: Patient monitoring, emergency response, and handover preparation.'}
            </p>
            <p className="text-xs text-gray-500">
              This is a demo attendance view; integrate with your HR system or biometric data for
              real tracking.
            </p>
          </Card>
        </div>
      </div>

      {/* Monthly calendar-style snapshot */}
      <Card className="bg-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">Monthly Attendance Snapshot</h2>
            <p className="text-xs text-gray-500">
              Highlighted days indicate completed {selectedShift === 'day' ? 'day' : 'night'} shifts.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {calendarDays.map((day) => {
            const isShiftDay = selectedShift === 'day' ? day % 2 === 1 : day % 3 === 0;
            return (
              <div
                key={day}
                className={`h-10 rounded-lg flex items-center justify-center text-sm ${
                  isShiftDay
                    ? 'bg-[#0297A7] text-white font-semibold'
                    : 'bg-gray-50 text-gray-500'
                }`}
              >
                {day}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}


