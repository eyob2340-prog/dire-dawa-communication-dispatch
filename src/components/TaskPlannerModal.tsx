import React, { useState, useEffect } from 'react';
import { TaskAssignment, StaffMember, Vehicle, Sector, TaskType, Language } from '../types';
import { X, Calendar, Clock, MapPin, Users, Car, Check, Copy, Share2, Sparkles, Lightbulb } from 'lucide-react';

interface TaskPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveTask: (task: TaskAssignment) => void;
  staffList: StaffMember[];
  vehicleList: Vehicle[];
  taskToEdit?: TaskAssignment | null;
}

const TITLE_SUGGESTIONS = [
  'የከንቲባው የኮሪደር ልማትና የ100 ቀን እቅድ የመስክ ምልከታ',
  'የድሬዳዋ አስተዳደር ምክር ቤት መደበኛ ጉባኤ',
  'የ2018 በጀት ዓመት የልማት ስራዎች የግምገማ መርሃ ግብር',
  'የኢንቨስትመንት ፕሮጀክቶች የምረቃና የመሰረት ድንጋይ ማስቀመጥ',
  'የፅዳትና ውበት ሳምንት ማስጀመሪያ መርሃ ግብር',
  'የነጋዴዎችና ባለሀብቶች የምክክር መድረክ',
  'የይዘት ባንክና ፖድካስት ቀረፃ',
  'የጥምቀትና በዓላት ቀጥታ ስርጭት (LIVE Broadcast)',
];

const VENUE_SUGGESTIONS = [
  'በክቡር ከንቲባ ጽ/ቤት አዳራሽ',
  'በድሬዳዋ አስተዳደር አዳራሽ',
  'በኮሪደር ልማት ሳይት (ቀበሌ 02)',
  'በከራማራ ሆቴል አዳራሽ',
  'በሳቢያን አዳራሽ',
  'በገዳ ሃራ የስብሰባ አዳራሽ',
  'በድሬዳዋ ኤርፖርት',
  'በድሬዳዋ ስታዲየም',
  'በጨፌ አዳራሽ',
  'በቢሮው ስቱዲዮ (ይዘት ባንክ)',
];

export const TaskPlannerModal: React.FC<TaskPlannerModalProps> = ({
  isOpen,
  onClose,
  onSaveTask,
  staffList,
  vehicleList,
  taskToEdit,
}) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-08-14');
  const [time, setTime] = useState('ጠዋት 2:00 ሰዓት');
  const [venue, setVenue] = useState('');
  const [sector, setSector] = useState<Sector>('general_admin');
  const [selectedJournalists, setSelectedJournalists] = useState<string[]>([]);
  const [selectedCameramen, setSelectedCameramen] = useState<string[]>([]);
  const [selectedTechnicians, setSelectedTechnicians] = useState<string[]>([]);
  const [selectedEditors, setSelectedEditors] = useState<string[]>([]);
  const [selectedDriver, setSelectedDriver] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [selectedTaskTypes, setSelectedTaskTypes] = useState<TaskType[]>(['news', 'video']);
  const [selectedLanguages, setSelectedLanguages] = useState<Language[]>(['amharic', 'oromo', 'somali']);
  const [notes, setNotes] = useState('ሰዓት ይከበር! ዜናዎች በፍጥነት ተሰርተው በሦስቱም ቋንቋ እንዲላኩ።');

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDate(taskToEdit.date);
      setTime(taskToEdit.time);
      setVenue(taskToEdit.venue);
      setSector(taskToEdit.sector);
      setSelectedJournalists(taskToEdit.journalists || []);
      setSelectedCameramen(taskToEdit.cameramen || []);
      setSelectedTechnicians(taskToEdit.technicians || []);
      setSelectedEditors(taskToEdit.editors || []);
      setSelectedDriver(taskToEdit.driverName || '');
      setSelectedVehicle(taskToEdit.vehicleName || '');
      setSelectedTaskTypes(taskToEdit.taskTypes || ['news', 'video']);
      setSelectedLanguages(taskToEdit.languages || ['amharic']);
      setNotes(taskToEdit.notes || '');
    } else {
      // Reset defaults
      setTitle('');
      setDate(new Date().toISOString().split('T')[0]);
      setTime('ጠዋት 2:00 ሰዓት');
      setVenue('');
      setSector('general_admin');
      setSelectedJournalists([]);
      setSelectedCameramen([]);
      setSelectedTechnicians([]); // Defaults empty unless LIVE task is toggled
      setSelectedEditors([]);
      setSelectedDriver(vehicleList[0]?.driverName || '');
      setSelectedVehicle(vehicleList[0]?.name || '');
      setSelectedTaskTypes(['news', 'video']);
      setSelectedLanguages(['amharic', 'oromo', 'somali']);
      setNotes('ሰዓት ይከበር! ዜናዎች በፍጥነት ተሰርተው በሦስቱም ቋንቋ እንዲላኩ።');
    }
  }, [taskToEdit, isOpen]);

  if (!isOpen) return null;

  const journalistsList = staffList.filter(s => s.role === 'journalists');
  const cameramenList = staffList.filter(s => s.role === 'cameramen');
  const techniciansList = staffList.filter(s => s.role === 'technicians');
  const editorsList = staffList.filter(s => s.role === 'editors');

  const toggleSelect = (list: string[], setList: (l: string[]) => void, name: string) => {
    if (list.includes(name)) {
      setList(list.filter(n => n !== name));
    } else {
      setList([...list, name]);
    }
  };

  const toggleTaskType = (type: TaskType) => {
    if (selectedTaskTypes.includes(type)) {
      const updated = selectedTaskTypes.filter(t => t !== type);
      setSelectedTaskTypes(updated);
      if (type === 'live' && !updated.includes('live')) {
        // Clear technicians when LIVE is removed
        setSelectedTechnicians([]);
      }
    } else {
      const updated = [...selectedTaskTypes, type];
      setSelectedTaskTypes(updated);
      if (type === 'live' && selectedTechnicians.length === 0) {
        // Automatically suggest available technicians for LIVE tasks
        const availTechs = techniciansList.map(t => t.name);
        setSelectedTechnicians(availTechs.slice(0, 2));
      }
    }
  };

  const toggleLanguage = (lang: Language) => {
    if (selectedLanguages.includes(lang)) {
      setSelectedLanguages(selectedLanguages.filter(l => l !== lang));
    } else {
      setSelectedLanguages([...selectedLanguages, lang]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !venue) {
      alert('እባክዎ የመርሃ ግብሩን ርዕስ እና ቦታ ይሙሉ!');
      return;
    }

    const newTask: TaskAssignment = {
      id: taskToEdit ? taskToEdit.id : `task-${Date.now()}`,
      title,
      date,
      time,
      venue,
      sector,
      status: taskToEdit ? taskToEdit.status : 'scheduled',
      journalists: selectedJournalists,
      cameramen: selectedCameramen,
      technicians: selectedTechnicians,
      editors: selectedEditors,
      coordinators: ['ትዕግስት ቶሎሳ'],
      driverName: selectedDriver,
      vehicleName: selectedVehicle,
      taskTypes: selectedTaskTypes,
      languages: selectedLanguages,
      notes,
      createdBy: 'ትዕግስት ቶሎሳ (አስተባባሪ)',
      createdAt: new Date().toISOString(),
    };

    onSaveTask(newTask);
    onClose();
  };

  // Preview generated Telegram Post
  const telegramPreview = `${date} ${time} ${venue} ${title}\n\n` +
    (selectedJournalists.length > 0 ? `ጋዜጠኞች፦\n${selectedJournalists.map((j, i) => `${i + 1},${j}`).join('\n')}\n\n` : '') +
    (selectedCameramen.length > 0 ? `ካሜራ ማኖች፦\n${selectedCameramen.map((c, i) => `${i + 1},${c}`).join('\n')}\n\n` : '') +
    (selectedTechnicians.length > 0 ? `ቴክኒሺያኖች (LIVE/Drone)፦\n${selectedTechnicians.map((t, i) => `${i + 1},${t}`).join('\n')}\n\n` : '') +
    (selectedDriver ? `ሹፌርና መኪና፦ ${selectedDriver} (${selectedVehicle})\n\n` : '') +
    (notes ? `ማሳሰቢያ፦ ${notes}\n\n` : '') +
    `የድሬዳዋ አስተዳደር መንግሥት ኮሙኒኬሽን ጉዳዮች ቢሮ`;

  const copyTelegramText = () => {
    navigator.clipboard.writeText(telegramPreview);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-blue-950 text-white px-6 py-4 flex items-center justify-between border-b border-blue-900 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-blue-600/30 text-blue-400 border border-blue-500/30">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                {taskToEdit ? 'የስራ ስምሪት ማሻሻያ' : 'አዲስ የስራ ስምሪትና ምደባ መፍጠሪያ'}
              </h2>
              <p className="text-xs text-blue-200">
                ጋዜጠኞች፣ ካሜራማኖች፣ ቴክኒሺያኖችና ተሽከርካሪዎችን በአንድ ቦታ ይመድቡ
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-blue-900 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-800">
          
          {/* Main Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Title with Suggestions */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                የመርሃ ግብሩ / የኢቨንቱ ርዕስ *
              </label>
              <input
                type="text"
                required
                placeholder="ምሳሌ፦ የከንቲባው የኮሪደር ልማት የመስክ ምልከታ"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3.5 py-2 focus:bg-white focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 font-medium"
              />

              {/* Title Suggestions */}
              <div className="mt-2 space-y-1">
                <span className="text-[11px] font-bold text-blue-700 flex items-center gap-1">
                  <Lightbulb className="w-3.5 h-3.5 text-blue-600" />
                  <span>የተለመዱ የመርሃ ግብር ርዕሶች (ምረጥ/ተጫን)፦</span>
                </span>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pt-0.5">
                  {TITLE_SUGGESTIONS.map((sug, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setTitle(sug)}
                      className="text-[11px] bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 px-2 py-0.5 rounded-lg transition-all font-medium text-left"
                    >
                      + {sug}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                ቀን (Date)
              </label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="ምሳሌ፦ 2026-08-14 ወይም ነሐሴ 8/2018"
                className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3.5 py-2 focus:bg-white focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                ሰዓት (Time)
              </label>
              <input
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="ምሳሌ፦ ጠዋት 2:00 ሰዓት / ከሰዓት 8:30"
                className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3.5 py-2 focus:bg-white focus:outline-none focus:border-blue-600"
              />
            </div>

            {/* Venue with Suggestions */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                ቦታ / ቦተዎች (Venue) *
              </label>
              <input
                type="text"
                required
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="ምሳሌ፦ በከራማራ ሆቴል / ሳቢያን ሜዳ / ኤርፖርት"
                className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3.5 py-2 focus:bg-white focus:outline-none focus:border-blue-600"
              />

              {/* Venue Suggestions */}
              <div className="mt-2 space-y-1">
                <span className="text-[11px] font-bold text-blue-700 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" />
                  <span>የተለመዱ የቦታ/ቦታዎች መምረጫዎች (ምረጥ/ተጫን)፦</span>
                </span>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pt-0.5">
                  {VENUE_SUGGESTIONS.map((vSug, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setVenue(vSug)}
                      className="text-[11px] bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 px-2 py-0.5 rounded-lg transition-all font-medium text-left"
                    >
                      📍 {vSug}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                የሚመለከተው ሴክተር / ክፍል
              </label>
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value as Sector)}
                className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3.5 py-2 focus:bg-white focus:outline-none focus:border-blue-600 font-medium"
              >
                <option value="general_admin">አጠቃላይ ኮሙኒኬሽን</option>
                <option value="mayor_office">ክቡር ከንቲባ ፅ/ቤት</option>
                <option value="health">ጤና ቢሮ</option>
                <option value="education">ትምህርት ቢሮ</option>
                <option value="trade_industry">ንግድ፣ ኢንዱስትሪና ኢንቨስትመንት</option>
                <option value="construction">ከተማ ልማትና ኮንስትራክሽን</option>
                <option value="police">ፖሊስ ኮሚሽን</option>
                <option value="youth_sport">ወጣቶችና ስፖርት</option>
              </select>
            </div>
          </div>

          {/* Journalists Multi-Select */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center justify-between">
              <span>የተመደቡ ጋዜጠኞች (Journalists):</span>
              <span className="text-blue-700 font-semibold">{selectedJournalists.length} ተመርጠዋል</span>
            </label>
            <div className="flex flex-wrap gap-1.5 p-3 bg-slate-50 rounded-xl border border-slate-200 max-h-36 overflow-y-auto">
              {journalistsList.map((j) => {
                const isSelected = selectedJournalists.includes(j.name);
                return (
                  <button
                    type="button"
                    key={j.id}
                    onClick={() => toggleSelect(selectedJournalists, setSelectedJournalists, j.name)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-blue-600 text-white font-semibold shadow-sm'
                        : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 text-white" />}
                    <span>{j.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cameramen Multi-Select */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center justify-between">
              <span>የተመደቡ ካሜራማኖች (Cameramen & Photographers):</span>
              <span className="text-fuchsia-700 font-semibold">{selectedCameramen.length} ተመርጠዋል</span>
            </label>
            <div className="flex flex-wrap gap-1.5 p-3 bg-slate-50 rounded-xl border border-slate-200 max-h-36 overflow-y-auto">
              {cameramenList.map((c) => {
                const isSelected = selectedCameramen.includes(c.name);
                return (
                  <button
                    type="button"
                    key={c.id}
                    onClick={() => toggleSelect(selectedCameramen, setSelectedCameramen, c.name)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-fuchsia-600 text-white font-semibold shadow-sm'
                        : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 text-white" />}
                    <span>{c.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Technicians & Editors */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-800">
                  ቴክኒሺያኖች (Technicians / Drone):
                </label>
                <span className="text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 font-semibold">
                  ለLIVE ስርጭቶች ብቻ የሚመደቡ
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 p-3 bg-slate-50 rounded-xl border border-slate-200 max-h-28 overflow-y-auto">
                {techniciansList.map((t) => {
                  const isSelected = selectedTechnicians.includes(t.name);
                  return (
                    <button
                      type="button"
                      key={t.id}
                      onClick={() => toggleSelect(selectedTechnicians, setSelectedTechnicians, t.name)}
                      className={`px-2.5 py-1 rounded text-xs font-medium ${
                        isSelected ? 'bg-amber-600 text-white font-semibold' : 'bg-white border border-slate-300 text-slate-700'
                      }`}
                    >
                      {t.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                የይዘት ኤዲተሮች (Editors):
              </label>
              <div className="flex flex-wrap gap-1.5 p-3 bg-slate-50 rounded-xl border border-slate-200 max-h-28 overflow-y-auto">
                {editorsList.map((e) => {
                  const isSelected = selectedEditors.includes(e.name);
                  return (
                    <button
                      type="button"
                      key={e.id}
                      onClick={() => toggleSelect(selectedEditors, setSelectedEditors, e.name)}
                      className={`px-2.5 py-1 rounded text-xs font-medium ${
                        isSelected ? 'bg-teal-700 text-white font-semibold' : 'bg-white border border-slate-300 text-slate-700'
                      }`}
                    >
                      {e.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Vehicle & Driver Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-blue-50/70 p-4 rounded-xl border border-blue-100">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                የተመደበ ተሽከርካሪ (Vehicle)
              </label>
              <select
                value={selectedVehicle}
                onChange={(e) => {
                  setSelectedVehicle(e.target.value);
                  const veh = vehicleList.find(v => v.name === e.target.value);
                  if (veh) setSelectedDriver(veh.driverName);
                }}
                className="w-full bg-white text-sm border border-slate-300 rounded-lg px-3.5 py-2 focus:outline-none focus:border-blue-600 font-medium"
              >
                {vehicleList.map(v => (
                  <option key={v.id} value={v.name}>{v.name} - {v.plateNumber}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                የተመደበ ሹፌር (Driver Name)
              </label>
              <input
                type="text"
                value={selectedDriver}
                onChange={(e) => setSelectedDriver(e.target.value)}
                placeholder="ምሳሌ፦ ዳንኤል (ዳኙ) / አሰፋ"
                className="w-full bg-white text-sm border border-slate-300 rounded-lg px-3.5 py-2 focus:outline-none focus:border-blue-600 font-medium"
              />
            </div>
          </div>

          {/* Output Types & Languages */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                የሚጠበቅ ውጤት (Task Output):
              </label>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'news', label: 'የፅሁፍ ዜና' },
                  { id: 'video', label: 'ቪዲዮ ዜና' },
                  { id: 'live', label: 'LIVE ስርጭት (ቴክኒሺያን ያስፈልጋል)' },
                  { id: 'spot', label: 'ስፖት' },
                  { id: 'documentary', label: 'ዶክመንተሪ' },
                  { id: 'voxpop', label: 'የህዝብ አስተያየት' },
                ].map(t => (
                  <button
                    type="button"
                    key={t.id}
                    onClick={() => toggleTaskType(t.id as TaskType)}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
                      selectedTaskTypes.includes(t.id as TaskType)
                        ? 'bg-blue-900 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 border border-slate-300'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                የሚዘጋጅባቸው ቋንቋዎች (Languages):
              </label>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'amharic', label: 'አማርኛ' },
                  { id: 'oromo', label: 'አፋን ኦሮሞ' },
                  { id: 'somali', label: 'አፍ ሶማሊ' },
                  { id: 'english', label: 'English' },
                ].map(l => (
                  <button
                    type="button"
                    key={l.id}
                    onClick={() => toggleLanguage(l.id as Language)}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
                      selectedLanguages.includes(l.id as Language)
                        ? 'bg-blue-700 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 border border-slate-300'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Special Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              ማሳሰቢያና ተጨማሪ መመሪያ (Special Instructions)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="ምሳሌ፦ ሰዓት ይከበር! ዜናዎች በፍጥነት ተሰርተው በሦስቱም ቋንቋ እንዲላኩ።"
              className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg p-3 focus:bg-white focus:outline-none focus:border-blue-600"
            />
          </div>

          {/* Live Telegram Format Preview Box */}
          <div className="bg-slate-900 text-slate-100 p-4 rounded-xl text-xs font-mono border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
              <span className="font-sans font-bold text-blue-400 flex items-center gap-1.5">
                <Share2 className="w-4 h-4" /> አውቶማቲክ የቴሌግራም መልእክት ፎርማት (Live Telegram Preview)
              </span>
              <button
                type="button"
                onClick={copyTelegramText}
                className="bg-blue-950 text-blue-300 hover:text-white px-2.5 py-1 rounded font-sans font-semibold flex items-center gap-1 border border-blue-800 text-xs"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-blue-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'ኮፒ ተደርጓል!' : 'ኮፒ አድርግ'}</span>
              </button>
            </div>
            <pre className="whitespace-pre-wrap leading-relaxed text-slate-200 text-xs">
              {telegramPreview}
            </pre>
          </div>

          {/* Submit Actions */}
          <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-200 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-all"
            >
              ተመለስ (Cancel)
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg text-sm font-bold shadow-lg hover:shadow-blue-600/30 transition-all"
            >
              {taskToEdit ? 'ስምሪቱን አስቀምጥ' : 'ስምሪቱን መዝግብና አውጣ'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

