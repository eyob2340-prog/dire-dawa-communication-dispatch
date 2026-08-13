import React, { useState } from 'react';
import { StaffMember, Role, Language } from '../types';
import { Users, Search, Plus, Phone, Globe, ShieldCheck, CheckCircle2, UserX, UserCheck, Briefcase, Edit, Trash2, X, Check } from 'lucide-react';

interface StaffDirectoryProps {
  staffList: StaffMember[];
  onAddStaff: (member: StaffMember) => void;
  onUpdateStaff?: (member: StaffMember) => void;
  onDeleteStaff?: (staffId: string) => void;
}

export const StaffDirectory: React.FC<StaffDirectoryProps> = ({
  staffList,
  onAddStaff,
  onUpdateStaff,
  onDeleteStaff,
}) => {
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');
  const [search, setSearch] = useState('');
  
  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [role, setRole] = useState<Role>('journalists');
  const [phone, setPhone] = useState('+2519');
  const [fayda, setFayda] = useState('');
  const [languages, setLanguages] = useState<Language[]>(['amharic']);
  const [status, setStatus] = useState<'available' | 'on_duty' | 'on_leave'>('available');
  const [assignedCount, setAssignedCount] = useState(0);

  const roleLabels: Record<Role, string> = {
    journalists: 'ጋዜጠኛ',
    cameramen: 'ካሜራማን',
    technicians: 'ቴክኒሺያን',
    editors: 'ኤዲተር',
    coordinators: 'አስተባባሪ',
    drivers: 'ሹፌር',
  };

  const languageLabels: Record<Language, { label: string; badge: string; deskName: string }> = {
    amharic: { label: 'አማርኛ', badge: '🇪🇹 አማርኛ', deskName: 'የአማርኛ ዴስክ' },
    oromo: { label: 'አፋን ኦሮሞ', badge: '🟢 አፋን ኦሮሞ', deskName: 'የአፋን ኦሮሞ ዴስክ' },
    somali: { label: 'አፍ ሶማሊ', badge: '🔵 አፍ ሶማሊ', deskName: 'የአፍ ሶማሊ ዴስክ' },
    english: { label: 'English', badge: '🌐 English', deskName: 'የእንግሊዝኛ ዴስክ' },
  };

  const openAddModal = () => {
    setName('');
    setRole('journalists');
    setPhone('+2519');
    setFayda('');
    setLanguages(['amharic']);
    setStatus('available');
    setAssignedCount(0);
    setIsAddModalOpen(true);
  };

  const openEditModal = (staff: StaffMember) => {
    setEditingStaff(staff);
    setName(staff.name);
    setRole(staff.role);
    setPhone(staff.phone);
    setFayda(staff.faydaId || '');
    setLanguages(staff.languages || ['amharic']);
    setStatus(staff.status);
    setAssignedCount(staff.totalTasksAssigned || 0);
  };

  const filteredStaff = staffList.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.phone.includes(search);
    const matchesRole = selectedRole === 'all' || s.role === selectedRole;
    const matchesLang = selectedLanguage === 'all' || s.languages.includes(selectedLanguage as Language);
    return matchesSearch && matchesRole && matchesLang;
  });

  const toggleLanguageOption = (lang: Language) => {
    if (languages.includes(lang)) {
      if (languages.length > 1) {
        setLanguages(languages.filter((l) => l !== lang));
      }
    } else {
      setLanguages([...languages, lang]);
    }
  };

  const handleCreateStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    const colors = [
      'bg-indigo-600 text-white',
      'bg-emerald-600 text-white',
      'bg-amber-600 text-white',
      'bg-teal-600 text-white',
      'bg-purple-600 text-white',
      'bg-rose-600 text-white',
    ];

    const newMember: StaffMember = {
      id: `st-new-${Date.now()}`,
      name,
      role,
      phone,
      faydaId: fayda || undefined,
      languages,
      status: 'available',
      avatarInitials: name.substring(0, 2),
      colorClass: colors[Math.floor(Math.random() * colors.length)],
      totalTasksAssigned: 0,
    };

    onAddStaff(newMember);
    setIsAddModalOpen(false);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStaff || !name) return;

    const updated: StaffMember = {
      ...editingStaff,
      name,
      role,
      phone,
      faydaId: fayda || undefined,
      languages,
      status,
      totalTasksAssigned: Number(assignedCount) || 0,
    };

    if (onUpdateStaff) {
      onUpdateStaff(updated);
    }
    setEditingStaff(null);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Top Header & Actions */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-bold text-slate-900">
              የቢሮው ባለሙያዎችና ሰራተኞች ማውጫ ({filteredStaff.length})
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            የጋዜጠኞች (በአማርኛ፣ አፋን ኦሮሞና አፍ ሶማሊ ዴስኮች)፣ ካሜራማኖች፣ ቴክኒሺያኖችና ሹፌሮች ዝርዝር
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-md hover:shadow-emerald-600/20 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>አዲስ ሰራተኛ መዝግብ</span>
        </button>
      </div>

      {/* Language Desks Quick Switcher Tabs */}
      <div className="bg-slate-900 text-white p-3.5 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="text-xs font-bold text-slate-300 flex items-center gap-2">
          <Globe className="w-4 h-4 text-emerald-400" />
          <span>የቋንቋ ዴስኮች ማጣሪያ (Language Desks Filter):</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'ሁሉንም ዴስኮች አሳይ' },
            { id: 'amharic', label: '🇪🇹 የአማርኛ ዴስክ' },
            { id: 'oromo', label: '🟢 የአፋን ኦሮሞ ዴስክ' },
            { id: 'somali', label: '🔵 የአፍ ሶማሊ ዴስክ' },
            { id: 'english', label: '🌐 የእንግሊዝኛ ዴስክ' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedLanguage(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedLanguage === tab.id
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">በስም ወይም በስልክ ፈልግ:</label>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ስም ወይም ስልክ ቁጥር..."
              className="w-full bg-white text-xs pl-9 pr-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-emerald-600"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">በዘርፍ/በሙያ ደምድም:</label>
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="w-full bg-white text-xs px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-emerald-600 font-medium"
          >
            <option value="all">ሁሉንም ሙያዎች አሳይ</option>
            <option value="journalists">ጋዜጠኞች ብቻ</option>
            <option value="cameramen">ካሜራማኖች ብቻ</option>
            <option value="technicians">ቴክኒሺያኖች ብቻ</option>
            <option value="editors">ኤዲተሮች ብቻ</option>
            <option value="coordinators">አስተባባሪዎች ብቻ</option>
            <option value="drivers">ሹፌሮች ብቻ</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            onClick={() => {
              setSelectedRole('all');
              setSelectedLanguage('all');
              setSearch('');
            }}
            className="w-full bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold py-2 rounded-lg transition-all"
          >
            ማጣሪያውን አፅዳ (Reset All Filters)
          </button>
        </div>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStaff.map((staff) => (
          <div
            key={staff.id}
            className="bg-white p-4.5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${staff.colorClass} font-bold text-sm flex items-center justify-center shrink-0 shadow-inner`}>
                    {staff.avatarInitials}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      {staff.name}
                    </h3>
                    <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 inline-block mt-0.5">
                      {roleLabels[staff.role]}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    staff.status === 'on_duty'
                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                      : staff.status === 'on_leave'
                      ? 'bg-rose-100 text-rose-800 border-rose-300'
                      : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  }`}>
                    {staff.status === 'on_duty' ? 'በስራ ላይ' : staff.status === 'on_leave' ? 'እረፍት' : 'ዝግጁ'}
                  </span>

                  {/* Edit & Delete Action Buttons */}
                  <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity pt-1">
                    <button
                      onClick={() => openEditModal(staff)}
                      title="በእጅ ማስተካከያ (Edit)"
                      className="p-1 rounded bg-slate-100 hover:bg-indigo-100 text-slate-600 hover:text-indigo-700 transition-all"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    {onDeleteStaff && (
                      <button
                        onClick={() => onDeleteStaff(staff.id)}
                        title="ሰርዝ (Delete)"
                        className="p-1 rounded bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Contact & Fayda */}
              <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 mb-3">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-slate-500">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>ስልክ፦</span>
                  </span>
                  <span className="font-semibold text-slate-800">{staff.phone}</span>
                </div>

                {staff.faydaId && (
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-slate-500">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>ፋይዳ መታወቂያ (FIN)፦</span>
                    </span>
                    <span className="font-mono font-semibold text-emerald-800">{staff.faydaId}</span>
                  </div>
                )}
              </div>

              {/* Language Desks Badges */}
              <div className="space-y-1 text-xs text-slate-600 mb-3">
                <span className="text-[10px] font-bold text-slate-500 block uppercase">የተመደቡባቸው የቋንቋ ዴስኮች፦</span>
                <div className="flex flex-wrap gap-1">
                  {staff.languages.map((l, idx) => (
                    <span key={idx} className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded-lg text-xs font-semibold border border-slate-200 shadow-2xs">
                      {languageLabels[l]?.badge || l}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Total Workload Stats */}
            <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                <span>የተሰሩ ምደባዎች (Workload)፦</span>
              </span>
              <span className="font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                {staff.totalTasksAssigned || 0} ስምሪቶች
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Staff Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-md w-full p-6 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200">
              <h3 className="text-base font-bold text-slate-900">
                አዲስ ባለሙያ / ሰራተኛ መመዝገቢያ
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateStaff} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">ሙሉ ስም *</label>
                <input
                  type="text"
                  required
                  placeholder="ምሳሌ፦ ሰላም አበበ"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">የስራ መደብ / ሙያ</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as Role)}
                  className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3 py-2 font-medium"
                >
                  <option value="journalists">ጋዜጠኛ (Journalist)</option>
                  <option value="cameramen">ካሜራማን (Cameraman/Photographer)</option>
                  <option value="technicians">ቴክኒሺያን (Technician/Drone)</option>
                  <option value="editors">ኤዲተር (Editor)</option>
                  <option value="coordinators">አስተባባሪ (Coordinator/Admin)</option>
                  <option value="drivers">ሹፌር (Driver)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">ስልክ ቁጥር</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">የፋይዳ ዲጂታል መታወቂያ ቁጥር (FIN)</label>
                <input
                  type="text"
                  placeholder="ምሳሌ፦ 4174 6324 9576"
                  value={fayda}
                  onChange={(e) => setFayda(e.target.value)}
                  className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3 py-2 font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">የሚችሏቸው የቋንቋ ዴስኮች (Desk Selection):</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'amharic', label: '🇪🇹 አማርኛ' },
                    { id: 'oromo', label: '🟢 አፋን ኦሮሞ' },
                    { id: 'somali', label: '🔵 አፍ ሶማሊ' },
                    { id: 'english', label: '🌐 English' },
                  ].map((l) => (
                    <button
                      type="button"
                      key={l.id}
                      onClick={() => toggleLanguageOption(l.id as Language)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border flex items-center justify-between ${
                        languages.includes(l.id as Language)
                          ? 'bg-emerald-600 text-white border-emerald-700'
                          : 'bg-slate-50 text-slate-700 border-slate-300'
                      }`}
                    >
                      <span>{l.label}</span>
                      {languages.includes(l.id as Language) && <Check className="w-3.5 h-3.5" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-slate-600 font-semibold"
                >
                  ተመለስ
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 text-white font-bold px-5 py-2 rounded-lg shadow-md hover:bg-emerald-500"
                >
                  መዝግብ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Staff Modal (በእጅ ማስተካከያ) */}
      {editingStaff && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-md w-full p-6 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Edit className="w-4 h-4 text-emerald-600" />
                <span>የሰራተኛ መረጃ በእጅ ማስተካከያ (Edit Staff)</span>
              </h3>
              <button onClick={() => setEditingStaff(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">ሙሉ ስም *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3 py-2 font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">የስራ መደብ</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as Role)}
                    className="w-full bg-slate-50 text-xs border border-slate-300 rounded-lg px-2.5 py-2 font-medium"
                  >
                    <option value="journalists">ጋዜጠኛ</option>
                    <option value="cameramen">ካሜራማን</option>
                    <option value="technicians">ቴክኒሺያን</option>
                    <option value="editors">ኤዲተር</option>
                    <option value="coordinators">አስተባባሪ</option>
                    <option value="drivers">ሹፌር</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">የስራ ሁኔታ</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full bg-slate-50 text-xs border border-slate-300 rounded-lg px-2.5 py-2 font-medium"
                  >
                    <option value="available">ዝግጁ (Available)</option>
                    <option value="on_duty">በስራ ላይ (On Duty)</option>
                    <option value="on_leave">እረፍት (On Leave)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">ስልክ ቁጥር</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3 py-2 font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">የፋይዳ ዲጂታል መታወቂያ ቁጥር (FIN)</label>
                <input
                  type="text"
                  value={fayda}
                  onChange={(e) => setFayda(e.target.value)}
                  className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3 py-2 font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">የተሰሩ ምደባዎች ብዛት (Total Tasks)</label>
                <input
                  type="number"
                  value={assignedCount}
                  onChange={(e) => setAssignedCount(Number(e.target.value))}
                  className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3 py-2 font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">የሚችሏቸው የቋንቋ ዴስኮች:</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'amharic', label: '🇪🇹 አማርኛ' },
                    { id: 'oromo', label: '🟢 አፋን ኦሮሞ' },
                    { id: 'somali', label: '🔵 አፍ ሶማሊ' },
                    { id: 'english', label: '🌐 English' },
                  ].map((l) => (
                    <button
                      type="button"
                      key={l.id}
                      onClick={() => toggleLanguageOption(l.id as Language)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border flex items-center justify-between ${
                        languages.includes(l.id as Language)
                          ? 'bg-emerald-600 text-white border-emerald-700'
                          : 'bg-slate-50 text-slate-700 border-slate-300'
                      }`}
                    >
                      <span>{l.label}</span>
                      {languages.includes(l.id as Language) && <Check className="w-3.5 h-3.5" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingStaff(null)}
                  className="px-4 py-2 text-slate-600 font-semibold"
                >
                  ተመለስ
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 text-white font-bold px-5 py-2 rounded-lg shadow-md hover:bg-emerald-500"
                >
                  ማስተካከያውን አስቀምጥ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

