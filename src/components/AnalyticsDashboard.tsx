import React from 'react';
import { TaskAssignment, StaffMember, Vehicle, PublicOpinionPoll } from '../types';
import { BarChart3, TrendingUp, Radio, Video, FileText, Globe, Users, Car, Calendar, ExternalLink, MessageSquare, CheckCircle2 } from 'lucide-react';

interface AnalyticsDashboardProps {
  tasks: TaskAssignment[];
  staff: StaffMember[];
  vehicles: Vehicle[];
  polls: PublicOpinionPoll[];
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ tasks, staff, vehicles, polls }) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in_progress').length;
  const scheduledTasks = tasks.filter(t => t.status === 'scheduled').length;

  const liveBroadcastsCount = tasks.filter(t => t.taskTypes?.includes('live')).length;
  const videoNewsCount = tasks.filter(t => t.taskTypes?.includes('video')).length;
  const spotsCount = tasks.filter(t => t.taskTypes?.includes('spot')).length;

  // Language counts
  const amharicTasks = tasks.filter(t => t.languages?.includes('amharic')).length;
  const oromoTasks = tasks.filter(t => t.languages?.includes('oromo')).length;
  const somaliTasks = tasks.filter(t => t.languages?.includes('somali')).length;

  // Top assigned staff
  const sortedStaff = [...staff]
    .sort((a, b) => (b.totalTasksAssigned || 0) - (a.totalTasksAssigned || 0))
    .slice(0, 6);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 block uppercase tracking-wider">ጠቅላላ የስራ ስምሪቶች</span>
            <span className="text-2xl font-black text-slate-900 mt-1 block">{totalTasks}</span>
            <span className="text-[11px] font-semibold text-emerald-600 mt-0.5 inline-block">
              {completedTasks} ተጠናቀዋል ({totalTasks > 0 ? Math.round((completedTasks/totalTasks)*100) : 0}%)
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 block uppercase tracking-wider">በስራ ላይ ያሉ (Active)</span>
            <span className="text-2xl font-black text-blue-600 mt-1 block">{inProgressTasks}</span>
            <span className="text-[11px] font-semibold text-blue-600 mt-0.5 inline-block">
              {scheduledTasks} ለስራ የተመደቡ
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
            <Radio className="w-6 h-6 animate-pulse" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 block uppercase tracking-wider">የቀጥታ (LIVE) ስርጭቶች</span>
            <span className="text-2xl font-black text-rose-600 mt-1 block">{liveBroadcastsCount}</span>
            <span className="text-[11px] font-semibold text-slate-500 mt-0.5 inline-block">
              {videoNewsCount} ቪዲዮ ዜናና ስፖት
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 border border-rose-100">
            <Video className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 block uppercase tracking-wider">ጠቅላላ ባለሙያዎች</span>
            <span className="text-2xl font-black text-purple-600 mt-1 block">{staff.length}</span>
            <span className="text-[11px] font-semibold text-purple-600 mt-0.5 inline-block">
              {vehicles.length} ተሽከርካሪዎች
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 border border-purple-100">
            <Users className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Language Breakdown & Output Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Language Multi-Lingual Media Output */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-emerald-600" />
              <h3 className="text-base font-bold text-slate-900">
                የብዙሀን መገናኛ ቋንቋዎች ተደራሽነት (Multilingual Coverage)
              </h3>
            </div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
              3 ዋና ቋንቋዎች
            </span>
          </div>

          <div className="space-y-4 pt-2">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
                <span>አማርኛ (Amharic News & Broadcasts)</span>
                <span>{amharicTasks} ስምሪቶች</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-600 h-full rounded-full transition-all" 
                  style={{ width: `${totalTasks > 0 ? (amharicTasks/totalTasks)*100 : 0}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
                <span>አፋን ኦሮሞ (Afaan Oromoo Coverage)</span>
                <span>{oromoTasks} ስምሪቶች</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-amber-500 h-full rounded-full transition-all" 
                  style={{ width: `${totalTasks > 0 ? (oromoTasks/totalTasks)*100 : 0}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
                <span>አፍ ሶማሊ (Af-Soomaali Press)</span>
                <span>{somaliTasks} ስምሪቶች</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-purple-600 h-full rounded-full transition-all" 
                  style={{ width: `${totalTasks > 0 ? (somaliTasks/totalTasks)*100 : 0}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Staff Workload Ranking */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-600" />
              <h3 className="text-base font-bold text-slate-900">
                የተጋበዙና ንቁ ባለሙያዎች የስራ ብዛት (Top Active Staff)
              </h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">በስምሪት ብዛት</span>
          </div>

          <div className="space-y-3 pt-1">
            {sortedStaff.map((st, index) => (
              <div key={st.id} className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">{st.name}</span>
                    <span className="text-[11px] text-slate-500">{st.phone}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-extrabold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">
                    {st.totalTasksAssigned} ስምሪቶች
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Public Opinion Polls & Surveys */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-emerald-600" />
            <div>
              <h3 className="text-base font-bold text-slate-900">
                የህዝብ አስተያየት መጠይቆችና የዲጂታል ፎርሞች (Public Surveys)
              </h3>
              <p className="text-xs text-slate-500">
                በከተማው አስተዳደር ድረገፅና ማህበራዊ ሚዲያ የተበተኑ የህዝብ አስተያየት መጠይቆች
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {polls.map((poll) => (
            <div key={poll.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded mb-2 inline-block">
                  {poll.category}
                </span>
                <h4 className="text-xs font-bold text-slate-900 mb-2 leading-snug">
                  {poll.title}
                </h4>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs mt-3">
                <span className="text-slate-600 font-semibold">{poll.responsesCount.toLocaleString()} ተሳትፎዎች</span>
                <a
                  href={poll.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1 hover:underline"
                >
                  <span>ፎርሙን ክፈት</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
