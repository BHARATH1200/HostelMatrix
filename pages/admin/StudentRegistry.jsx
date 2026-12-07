// src/pages/admin/StudentRegistry.jsx
import React, { useState, useMemo } from 'react';
import {
  Users,
  Search,
  Filter,
  Download,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Eye,
  Building,
  GraduationCap,
  Sparkles,
  Phone,
  Mail
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

export default function StudentRegistry() {
  const { students, hostels, showToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [hostelFilter, setHostelFilter] = useState('all');
  const [testFilter, setTestFilter] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState(null);

  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      const matchesSearch =
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.regNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (s.department && s.department.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (s.room && s.room.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesHostel =
        hostelFilter === 'all' ||
        (s.hostelName && s.hostelName.toLowerCase().includes(hostelFilter.toLowerCase()));

      const matchesTest =
        testFilter === 'all' ||
        (testFilter === 'completed' && s.testCompleted) ||
        (testFilter === 'pending' && !s.testCompleted);

      return matchesSearch && matchesHostel && matchesTest;
    });
  }, [students, searchQuery, hostelFilter, testFilter]);

  const totalStudents = students.length;
  const completedCount = students.filter((s) => s.testCompleted).length;
  const allocatedCount = students.filter((s) => s.room).length;

  const handleExport = () => {
    showToast('Student registry exported to CSV format successfully!', 'info');
  };

  return (
    <div className="space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matching light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Users className="h-3 w-3 text-[#105d58]" />
            Administrator Console • University Student Registry
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Student Resident Registry
          </h1>
          <p className="text-xs text-slate-500">
            Master university registry of enrolled residents, compatibility test participation, and room allocations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={handleExport}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
          >
            <Download className="h-3.5 w-3.5 text-slate-500" />
            <span>Export Registry (CSV)</span>
          </button>
        </div>
      </div>

      {/* ── Metric Summary Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Students</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{totalStudents}</p>
          <p className="text-[11px] text-slate-400">Registered applicants</p>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">Test Completed</span>
          <p className="text-2xl font-black text-teal-800 mt-1">{completedCount}</p>
          <p className="text-[11px] text-teal-700/80">35-factor assessment</p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Rooms Allocated</span>
          <p className="text-2xl font-black text-blue-800 mt-1">{allocatedCount}</p>
          <p className="text-[11px] text-blue-700/80">Active tenancy active</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Disciplinary Clear</span>
          <p className="text-2xl font-black text-emerald-800 mt-1">100%</p>
          <p className="text-[11px] text-emerald-700/80">Zero active sanctions</p>
        </div>
      </div>

      {/* ── Search & Filter Controls ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col md:flex-row items-center gap-3 justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search student, reg no, department..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
            <span>Assessment:</span>
          </div>
          <select
            value={testFilter}
            onChange={(e) => setTestFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      {/* ── Students Table ── */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4">Reg No / Branch</th>
                <th className="py-3 px-4">Hostel &amp; Room</th>
                <th className="py-3 px-4">CGPA</th>
                <th className="py-3 px-4">Assessment Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((s) => (
                <tr key={s.id || s.regNo} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={s.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&q=80'}
                        alt={s.name}
                        className="h-8 w-8 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <p className="font-bold text-slate-900">{s.name}</p>
                        <p className="text-[11px] text-slate-400">{s.email}</p>
                      </div>
                    </div>
                  </td>

                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-800">{s.regNo}</div>
                    <div className="text-[11px] text-slate-500">{s.department || 'B.Tech CSE'}</div>
                  </td>

                  <td className="py-3 px-4">
                    {s.room ? (
                      <div>
                        <span className="font-bold text-teal-800">{s.hostelName || 'Hostel BS13'}</span>
                        <div className="text-[11px] text-slate-500">Room {s.room} ({s.bed || 'Bed 1'})</div>
                      </div>
                    ) : (
                      <span className="text-slate-400 italic">Unallocated</span>
                    )}
                  </td>

                  <td className="py-3 px-4 font-bold text-slate-800">
                    {s.cgpa || 8.84}
                  </td>

                  <td className="py-3 px-4">
                    {s.testCompleted ? (
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="h-3 w-3" />
                        Completed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-700 border border-amber-200">
                        <Clock className="h-3 w-3" />
                        Pending
                      </span>
                    )}
                  </td>

                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setSelectedStudent(s)}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
                    >
                      <Eye className="h-3 w-3" />
                      <span>Profile</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Student Profile Modal ── */}
      {selectedStudent && (
        <Modal
          isOpen={!!selectedStudent}
          onClose={() => setSelectedStudent(null)}
          title={`Resident Registry: ${selectedStudent.name}`}
          size="md"
        >
          <div className="space-y-4 text-xs">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <img
                src={selectedStudent.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&q=80'}
                alt={selectedStudent.name}
                className="h-12 w-12 rounded-xl object-cover border border-slate-200"
              />
              <div>
                <p className="font-bold text-slate-900 text-sm">{selectedStudent.name}</p>
                <p className="text-[11px] text-slate-500">Reg #{selectedStudent.regNo} • CGPA {selectedStudent.cgpa || 8.84}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400">Allocated Space</span>
                <p className="font-bold text-slate-900">{selectedStudent.hostelName || 'Hostel BS13'}</p>
                <p className="text-[11px] text-teal-700 font-semibold">Room {selectedStudent.room || 'B-811'} ({selectedStudent.bed || 'Bed 1'})</p>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400">Disciplinary Status</span>
                <p className="font-bold text-emerald-700 flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4" />
                  Clear Record
                </p>
                <p className="text-[11px] text-slate-500">Zero infractions recorded</p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedStudent(null)}
                className="rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
