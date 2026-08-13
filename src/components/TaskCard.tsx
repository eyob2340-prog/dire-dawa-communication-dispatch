import React, { useState } from 'react';
import { TaskAssignment, TaskStatus, Language } from '../types';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Car, 
  Copy, 
  Check, 
  Share2, 
  Edit, 
  Trash2, 
  Radio, 
  Video, 
  FileText, 
  Globe,
  Sparkles,
  ChevronDown
} from 'lucide-react';

interface TaskCardProps {
  task: TaskAssignment;
  onUpdateStatus: (taskId: string, newStatus: TaskStatus) => void;
  onEdit: (task: TaskAssignment) => void;
  onDelete: (taskId: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onUpdateStatus,
  onEdit,
  onDelete,
}) => {
  const [copied, setCopied] = useState(false);
  const [showTelegramPreview, setShowTelegramPreview] = useState(false);

  // Generate standardized Amharic Telegram dispatch text
  const generateTelegramPost = () => {
    let post = `${task.date} ${task.time} ${task.venue} ${task.title}\n\n`;
    
    if (task.journalists && task.journalists.length > 0) {
      post += `ጋዜጠኞች፦\n${task.journalists.map((j, i) => `${i + 1}. ${j}`).join('\n')}\n\n`;
    }
    
    if (task.cameramen && task.cameramen.length > 0) {
      post += `ካሜራ ማኖች፦\n${task.cameramen.map((c, i) => `${i + 1}. ${c}`).join('\n')}\n\n`;
    }

    if (task.technicians && task.technicians.length > 0) {
      post += `ቴክኒሺያኖች፦\n${task.technicians.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n\n`;
    }

    if (task.editors && task.editors.length > 0) {
      post += `ኤዲተሮች፦\n${task.editors.map((e, i) => `${i + 1}. ${e}`).join('\n')}\n\n`;
    }

    if (task.driverName || task.vehicleName) {
      post += `ሹፌርና መኪና፦ ${task.driverName || 'ተመድቧል'} (${task.vehicleName || 'የቢሮ መኪና'})\n\n`;
    }

    if (task.notes) {
      post += `ማሳሰቢያ፦\n${task.notes}\n\n`;
    } else {
      post += `ማሳሰቢያ፦ ሰዓት ይከበር! ዜናዎች በፍጥነት ተሰርተው በሦስቱም ቋንቋ እንዲላኩ።\n\n`;
    }

    post += `የድሬዳዋ አስተዳደር መንግሥት ኮሙኒኬሽን ጉዳዮች ቢሮ`;
    return post;
  };

  const handleCopyTelegramText = () => {
    const text = generateTelegramPost();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const statusBadge = {
    scheduled: { label: 'የተመደበ (ለስራ ዝግጁ)', color: 'bg-amber-100 text-amber-800 border-amber-300' },
    in_progress: { label: 'በስራ ላይ ያለ (Active)', color: 'bg-blue-100 text-blue-800 border-blue-300 animate-pulse' },
    completed: { label: 'ተጠናቋል (Done)', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
    cancelled: { label: 'ተሰርዟል', color: 'bg-rose-100 text-rose-800 border-rose-300' },
  }[task.status];

  const sectorLabels: Record<string, string> = {
    mayor_office: 'ክቡር ከንቲባ ፅ/ቤት',
    health: 'ጤና ቢሮ',
    education: 'ትምህርት ቢሮ',
    trade_industry: 'ንግድ፣ ኢንዱስትሪና ኢንቨስትመንት',
    construction: 'ከተማ ልማትና ኮንስትራክሽን',
    police: 'ፖሊስ ኮሚሽን',
    youth_sport: 'ወጣቶችና ስፖርት',
    general_admin: 'አጠቃላይ አስተዳደር',
  };

  const taskTypeLabels: Record<string, string> = {
    news: 'የፅሁፍ ዜና',
    video: 'ቪዲዮ ዜና',
    live: 'LIVE ስርጭት',
    spot: 'ስፖት',
    documentary: 'ዶክመንተሪ',
    voxpop: 'የህዝብ አስተያየት',
    podcast: 'ፖድካስት',
    tiktok: 'ቲክቶክ ይዘት',
  };

  const languageLabels: Record<Language, string> = {
    amharic: 'አማርኛ',
    oromo: 'አፋን ኦሮሞ',
    somali: 'አፍ ሶማሊ',
    english: 'English',
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between">
      
      {/* Top Bar */}
      <div className="p-4 sm:p-5 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${statusBadge.color}`}>
            {statusBadge.label}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
              {sectorLabels[task.sector] || 'ኮሙኒኬሽን'}
            </span>
            <select
              value={task.status}
              onChange={(e) => onUpdateStatus(task.id, e.target.value as TaskStatus)}
              className="text-xs bg-slate-50 border border-slate-300 rounded px-2 py-1 text-slate-700 focus:outline-none focus:border-emerald-500 font-medium"
            >
              <option value="scheduled">ምደባን ቀይር: ተመድቧል</option>
              <option value="in_progress">ምደባን ቀይር: በስራ ላይ</option>
              <option value="completed">ምደባን ቀይር: ተጠናቋል</option>
              <option value="cancelled">ምደባን ቀይር: ተሰርዟል</option>
            </select>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">
          {task.title}
        </h3>

        {/* Meta details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 mb-4 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="font-semibold text-slate-800">{task.date}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span className="font-semibold text-slate-800">{task.time}</span>
          </div>
          <div className="flex items-center gap-1.5 col-span-1 sm:col-span-2">
            <MapPin className="w-3.5 h-3.5 text-rose-600 shrink-0" />
            <span className="font-medium text-slate-800 line-clamp-1">{task.venue}</span>
          </div>
        </div>

        {/* Team List Breakdown */}
        <div className="space-y-2 mb-4 text-xs">
          {task.journalists && task.journalists.length > 0 && (
            <div className="flex items-start gap-2">
              <span className="font-bold text-slate-700 shrink-0 w-20">ጋዜጠኞች፦</span>
              <div className="flex flex-wrap gap-1 flex-1">
                {task.journalists.map((j, i) => (
                  <span key={i} className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-medium border border-indigo-100">
                    {j}
                  </span>
                ))}
              </div>
            </div>
          )}

          {task.cameramen && task.cameramen.length > 0 && (
            <div className="flex items-start gap-2">
              <span className="font-bold text-slate-700 shrink-0 w-20">ካሜራማን፦</span>
              <div className="flex flex-wrap gap-1 flex-1">
                {task.cameramen.map((c, i) => (
                  <span key={i} className="bg-fuchsia-50 text-fuchsia-700 px-2 py-0.5 rounded font-medium border border-fuchsia-100">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(task.technicians?.length || 0) > 0 || (task.editors?.length || 0) > 0 ? (
            <div className="flex items-start gap-2">
              <span className="font-bold text-slate-700 shrink-0 w-20">ቴክኒክ/ኤዲተር፦</span>
              <div className="flex flex-wrap gap-1 flex-1">
                {task.technicians?.map((t, i) => (
                  <span key={i} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">
                    {t}
                  </span>
                ))}
                {task.editors?.map((e, i) => (
                  <span key={`e-${i}`} className="bg-teal-50 text-teal-700 px-2 py-0.5 rounded font-medium border border-teal-100">
                    {e}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {/* Driver & Vehicle */}
          <div className="flex items-center gap-2 pt-1 border-t border-slate-100">
            <Car className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="font-bold text-slate-700">ሹፌርና መኪና፦</span>
            <span className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded font-semibold text-xs">
              {task.driverName || 'ተመድቧል'} ({task.vehicleName || 'የቢሮ ሰርቪስ'})
            </span>
          </div>
        </div>

        {/* Task Outputs & Languages Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-[11px]">
          <div className="flex flex-wrap gap-1">
            {task.taskTypes?.map((tt, i) => (
              <span key={i} className="bg-slate-800 text-white px-2 py-0.5 rounded font-medium">
                {taskTypeLabels[tt] || tt}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-1 text-slate-500">
            <Globe className="w-3 h-3 text-emerald-600" />
            <span>{task.languages?.map(l => languageLabels[l] || l).join('፣ ')}</span>
          </div>
        </div>
      </div>

      {/* Telegram Message Preview Accordion */}
      {showTelegramPreview && (
        <div className="bg-slate-900 text-slate-100 p-4 text-xs font-mono border-t border-slate-800 space-y-2 relative">
          <div className="flex items-center justify-between text-slate-400 pb-1 border-b border-slate-800">
            <span className="font-bold text-emerald-400 flex items-center gap-1">
              <Share2 className="w-3.5 h-3.5" /> የቴሌግራም መልእክት ፎርማት (Ready to Post)
            </span>
            <button
              onClick={handleCopyTelegramText}
              className="text-emerald-400 hover:text-emerald-300 font-sans font-semibold flex items-center gap-1 bg-emerald-950 px-2 py-1 rounded border border-emerald-800"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'ኮፒ ተደርጓል!' : 'ኮፒ አድርግ'}</span>
            </button>
          </div>
          <pre className="whitespace-pre-wrap leading-relaxed text-slate-200 text-xs">
            {generateTelegramPost()}
          </pre>
        </div>
      )}

      {/* Card Actions Footer */}
      <div className="bg-slate-50 px-4 py-2.5 border-t border-slate-200 flex items-center justify-between gap-2">
        <button
          onClick={() => setShowTelegramPreview(!showTelegramPreview)}
          className="text-xs text-indigo-700 hover:text-indigo-900 font-semibold flex items-center gap-1.5 hover:underline"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>{showTelegramPreview ? 'የቴሌግራም ፅሁፍ ደብቅ' : 'የቴሌግራም ፅሁፍ አውጣ (Bot Format)'}</span>
          <ChevronDown className={`w-3 h-3 transition-transform ${showTelegramPreview ? 'rotate-180' : ''}`} />
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(task)}
            title="ስምሪቱን አሻሽል"
            className="p-1.5 text-slate-600 hover:text-indigo-600 hover:bg-slate-200 rounded transition-all"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            title="ስምሪቱን ሰርዝ"
            className="p-1.5 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded transition-all"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
