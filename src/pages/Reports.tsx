import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Download, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Generate mock student data
const generateStudents = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: String(i + 1).padStart(3, '0'),
    present: false,
  }));
};

export const Reports: React.FC = () => {
  const [startDate] = useState('01/26/2026');
  const [endDate] = useState('01/26/2026');
  const [filter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  const students = generateStudents(63);
  const presentCount = students.filter(s => s.present).length;
  const absentCount = students.length - presentCount;
  const absentPercentage = Math.round((absentCount / students.length) * 100);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <BarChart3 className="w-6 h-6 text-primary" />
          <h1 className="text-2xl font-bold text-white">Attendance Report</h1>
        </div>
        <p className="text-slate-400">View and export daily or historical attendance records.</p>
      </div>

      {/* Filters */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-4 space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <Select defaultValue={startDate}>
            <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
              <SelectValue placeholder="Start Date" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="01/26/2026">01/26/2026</SelectItem>
              <SelectItem value="01/25/2026">01/25/2026</SelectItem>
              <SelectItem value="01/24/2026">01/24/2026</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue={endDate}>
            <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
              <SelectValue placeholder="End Date" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="01/26/2026">01/26/2026</SelectItem>
              <SelectItem value="01/25/2026">01/25/2026</SelectItem>
              <SelectItem value="01/24/2026">01/24/2026</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
              <SelectValue placeholder="Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Students</SelectItem>
              <SelectItem value="present">Present Only</SelectItem>
              <SelectItem value="absent">Absent Only</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <Input
              type="text"
              placeholder="Search by Name/PIN..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500"
            />
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white gap-2">
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Student Grid */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-4">
        <h2 className="text-lg font-semibold text-white mb-4">
          All Students Attendance for January 26, 2026
        </h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-5 gap-2"
        >
          {students.map((student) => (
            <motion.div
              key={student.id}
              variants={itemVariants}
              className={`py-2 px-3 rounded-lg text-center font-medium text-sm ${
                student.present
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
              }`}
            >
              {student.id}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Daily Attendance Ratio */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white text-center mb-4">
          Daily Attendance Ratio
        </h2>
        <div className="text-center mb-4">
          <span className="text-4xl font-bold text-white">{presentCount}</span>
          <span className="text-slate-400"> / {students.length} Present</span>
        </div>
        
        {/* Donut Chart */}
        <div className="relative w-40 h-40 mx-auto">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="currentColor"
              strokeWidth="12"
              className="text-slate-700"
            />
            {/* Absent portion (red) */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="currentColor"
              strokeWidth="12"
              strokeDasharray={`${absentPercentage * 2.51} 251`}
              className="text-rose-500"
            />
            {/* Present portion (green) */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="currentColor"
              strokeWidth="12"
              strokeDasharray={`${(100 - absentPercentage) * 2.51} 251`}
              strokeDashoffset={`-${absentPercentage * 2.51}`}
              className="text-emerald-500"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-bold text-rose-400">{absentPercentage}%</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500" />
            <span className="text-sm text-slate-400">Absent</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-sm text-slate-400">Present</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
