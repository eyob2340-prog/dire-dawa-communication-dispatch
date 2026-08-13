import React, { useState, useEffect } from 'react';
import { TaskAssignment, StaffMember, Vehicle, TaskStatus } from './types';
import { INITIAL_STAFF, INITIAL_VEHICLES, INITIAL_TASKS, INITIAL_POLLS } from './data/mockData';
import { Navbar } from './components/Navbar';
import { TaskCard } from './components/TaskCard';
import { TaskPlannerModal } from './components/TaskPlannerModal';
import { TelegramBotParser } from './components/TelegramBotParser';
import { StaffDirectory } from './components/StaffDirectory';
import { VehicleManager } from './components/VehicleManager';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { AiAssistant } from './components/AiAssistant';
import { 
  Calendar, 
  Users, 
  Car, 
  Radio, 
  Plus, 
  Sparkles, 
  Filter, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Building2,
  Share2,
  TrendingUp,
  MessageSquare
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // LocalStorage state initialization
  const [tasks, setTasks] = useState<TaskAssignment[]>(() => {
    const saved = localStorage.getItem('dgc_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [staff, setStaff] = useState<StaffMember[]>(() => {
    const saved = localStorage.getItem('dgc_staff');
    return saved ? JSON.parse(saved) : INITIAL_STAFF;
  });

  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    const saved = localStorage.getItem('dgc_vehicles');
    return saved ? JSON.parse(saved) : INITIAL_VEHICLES;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sectorFilter, setSectorFilter] = useState<string>('all');

  // Modal State
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<TaskAssignment | null>(null);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('dgc_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('dgc_staff', JSON.stringify(staff));
  }, [staff]);

  useEffect(() => {
    localStorage.setItem('dgc_vehicles', JSON.stringify(vehicles));
  }, [vehicles]);

  // Handlers
  const handleSaveTask = (savedTask: TaskAssignment) => {
    setTasks(prev => {
      const exists = prev.some(t => t.id === savedTask.id);
      if (exists) {
        return prev.map(t => t.id === savedTask.id ? savedTask : t);
      }
      return [savedTask, ...prev];
    });
  };

  const handleUpdateStatus = (taskId: string, newStatus: TaskStatus) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
  };

  const handleDeleteTask = (taskId: string) => {
    if (confirm('እርግጠኛ ነዎት ይህ የስራ ስምሪት እንዲሰረዝ ይፈልጋሉ?')) {
      setTasks(prev => prev.filter(t => t.id !== taskId));
    }
  };

  const handleEditTask = (task: TaskAssignment) => {
    setTaskToEdit(task);
    setIsTaskModalOpen(true);
  };

  const handleOpenNewTaskModal = () => {
    setTaskToEdit(null);
    setIsTaskModalOpen(true);
  };

  const handleAddStaff = (newMember: StaffMember) => {
    setStaff(prev => [newMember, ...prev]);
  };

  const handleUpdateStaff = (updatedMember: StaffMember) => {
    setStaff(prev => prev.map(s => s.id === updatedMember.id ? updatedMember : s));
  };

  const handleDeleteStaff = (staffId: string) => {
    if (confirm('እርግጠኛ ነዎት ይህ ሰራተኛ እንዲሰረዝ ይፈልጋሉ?')) {
      setStaff(prev => prev.filter(s => s.id !== staffId));
    }
  };

  const handleAddVehicle = (newVeh: Vehicle) => {
    setVehicles(prev => [newVeh, ...prev]);
  };

  const handleUpdateVehicle = (updatedVeh: Vehicle) => {
    setVehicles(prev => prev.map(v => v.id === updatedVeh.id ? updatedVeh : v));
  };

  const handleDeleteVehicle = (vehicleId: string) => {
    if (confirm('እርግጠኛ ነዎት ይህ ተሽከርካሪ እንዲሰረዝ ይፈልጋሉ?')) {
      setVehicles(prev => prev.filter(v => v.id !== vehicleId));
    }
  };

  const handleImportParsedTask = (parsedTask: TaskAssignment) => {
    handleSaveTask(parsedTask);
    setActiveTab('tasks');
  };

  // Filter Tasks
  const filteredTasks = tasks.filter(t => {
    const matchesSearch = 
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.journalists?.some(j => j.toLowerCase().includes(searchQuery.toLowerCase())) ||
      t.driverName?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    const matchesSector = sectorFilter === 'all' || t.sector === sectorFilter;

    return matchesSearch && matchesStatus && matchesSector;
  });

  const activeTasksCount = tasks.filter(t => t.status === 'scheduled' || t.status === 'in_progress').length;

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 flex flex-col selection:bg-blue-600 selection:text-white">
      
      {/* Header & Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openNewTaskModal={handleOpenNewTaskModal}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeTasksCount={activeTasksCount}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        
        {/* Tab 1: Dashboard Overview */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            
            {/* Quick Hero Banner */}
            <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-slate-800">
              <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-blue-500/10 to-transparent pointer-events-none hidden md:block"></div>
              
              <div className="relative z-10 space-y-4 max-w-3xl">
                <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 border border-blue-500/30 px-3 py-1 rounded-full text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  <span>የድሬዳዋ አስተዳደር ኮሚኒኬሽን የሰው ሃብትና ስምሪት ገፅ</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                  ዘመናዊ፣ የተቀናጀና አውቶማቲክ የስራ ስምሪት ማኔጅመንት ስርዓት
                </h2>

                <p className="text-sm text-slate-300 leading-relaxed">
                  በቴሌግራም ቻቶች ይሰጡ የነበሩ የስራ ምደባዎችን፣ የጋዜጠኞችና ካሜራማኖች ስምሪትን፣ የተሽከርካሪዎች ስምሪትንና የብዙሀን መገናኛ ዘገባዎችን በዘመናዊ ዳሽቦርድ ያስተዳድሩ።
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={handleOpenNewTaskModal}
                    className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-lg hover:shadow-blue-600/30 transition-all flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>አዲስ ስምሪት መዝግብ</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('ai-parser')}
                    className="bg-slate-800 hover:bg-slate-700 text-blue-200 font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl border border-slate-700 transition-all flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-blue-400" />
                    <span>የቴሌግራም ፅሁፍ በአውቶማቲክ ተንትን</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Status Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              <div 
                onClick={() => { setStatusFilter('all'); setActiveTab('tasks'); }}
                className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:border-blue-500 transition-all"
              >
                <span className="text-[11px] font-bold text-slate-500 block uppercase">ጠቅላላ ስምሪቶች</span>
                <span className="text-2xl font-black text-slate-900 mt-1 block">{tasks.length}</span>
                <span className="text-[10px] font-bold text-blue-600 mt-1 block">ሁሉንም አሳይ &rarr;</span>
              </div>

              <div 
                onClick={() => { setStatusFilter('scheduled'); setActiveTab('tasks'); }}
                className="bg-amber-50/70 p-4 rounded-xl border border-amber-200 shadow-sm cursor-pointer hover:border-amber-400 transition-all"
              >
                <span className="text-[11px] font-bold text-amber-800 block uppercase">የተመደቡ (Scheduled)</span>
                <span className="text-2xl font-black text-amber-900 mt-1 block">
                  {tasks.filter(t => t.status === 'scheduled').length}
                </span>
                <span className="text-[10px] font-bold text-amber-700 mt-1 block">ለስራ ዝግጁ &rarr;</span>
              </div>

              <div 
                onClick={() => { setStatusFilter('in_progress'); setActiveTab('tasks'); }}
                className="bg-blue-50/70 p-4 rounded-xl border border-blue-200 shadow-sm cursor-pointer hover:border-blue-400 transition-all"
              >
                <span className="text-[11px] font-bold text-blue-800 block uppercase">በስራ ላይ ያሉ (Active)</span>
                <span className="text-2xl font-black text-blue-900 mt-1 block">
                  {tasks.filter(t => t.status === 'in_progress').length}
                </span>
                <span className="text-[10px] font-bold text-blue-700 mt-1 block">በቀጥታ ስራ ላይ &rarr;</span>
              </div>

              <div 
                onClick={() => { setStatusFilter('completed'); setActiveTab('tasks'); }}
                className="bg-emerald-50/70 p-4 rounded-xl border border-emerald-200 shadow-sm cursor-pointer hover:border-emerald-400 transition-all"
              >
                <span className="text-[11px] font-bold text-emerald-800 block uppercase">የተጠናቀቁ (Done)</span>
                <span className="text-2xl font-black text-emerald-900 mt-1 block">
                  {tasks.filter(t => t.status === 'completed').length}
                </span>
                <span className="text-[10px] font-bold text-emerald-700 mt-1 block">ተጠናቀዋል &rarr;</span>
              </div>
            </div>

            {/* Active Duties List */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <Radio className="w-5 h-5 text-emerald-600 animate-pulse" />
                  <span>የዛሬና ንቁ የስራ ስምሪቶች (Active Assignments)</span>
                </h3>
                <button
                  onClick={() => setActiveTab('tasks')}
                  className="text-xs font-bold text-emerald-700 hover:text-emerald-900"
                >
                  ሁሉንም ስምሪቶች ይመልከቱ &rarr;
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tasks.slice(0, 4).map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onUpdateStatus={handleUpdateStatus}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                  />
                ))}
              </div>
            </div>

            {/* Analytics Summary */}
            <AnalyticsDashboard tasks={tasks} staff={staff} vehicles={vehicles} polls={INITIAL_POLLS} />

          </div>
        )}

        {/* Tab 2: All Tasks View */}
        {activeTab === 'tasks' && (
          <div className="space-y-6">
            
            {/* Filter Controls */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-emerald-600" />
                  <h2 className="text-base font-bold text-slate-900">
                    የስራ ስምሪቶች ማጣሪያና ዝርዝር
                  </h2>
                </div>
                <span className="text-xs text-slate-500 font-medium">
                  {filteredTasks.length} ስምሪቶች ተገኝተዋል
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">በሁኔታ (Status):</label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full bg-slate-50 text-xs px-3 py-2 rounded-lg border border-slate-300 font-medium focus:outline-none focus:border-emerald-600"
                  >
                    <option value="all">ሁሉንም ሁኔታዎች አሳይ</option>
                    <option value="scheduled">የተመደቡ ብቻ (Scheduled)</option>
                    <option value="in_progress">በስራ ላይ ያሉ ብቻ (Active)</option>
                    <option value="completed">የተጠናቀቁ ብቻ (Done)</option>
                    <option value="cancelled">የተሰረዙ ብቻ</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">በሴክተር / ዘርፍ (Sector):</label>
                  <select
                    value={sectorFilter}
                    onChange={(e) => setSectorFilter(e.target.value)}
                    className="w-full bg-slate-50 text-xs px-3 py-2 rounded-lg border border-slate-300 font-medium focus:outline-none focus:border-emerald-600"
                  >
                    <option value="all">ሁሉንም ሴክተሮች አሳይ</option>
                    <option value="mayor_office">ክቡር ከንቲባ ፅ/ቤት</option>
                    <option value="health">ጤና ቢሮ</option>
                    <option value="education">ትምህርት ቢሮ</option>
                    <option value="trade_industry">ንግድና ኢንዱስትሪ</option>
                    <option value="construction">ከተማ ልማትና ኮንስትራክሽን</option>
                    <option value="police">ፖሊስ ኮሚሽን</option>
                    <option value="youth_sport">ወጣቶችና ስፖርት</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    onClick={() => {
                      setStatusFilter('all');
                      setSectorFilter('all');
                      setSearchQuery('');
                    }}
                    className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-2 rounded-lg transition-all"
                  >
                    ማጣሪያውን አፅዳ (Reset Filters)
                  </button>
                </div>
              </div>
            </div>

            {/* Task Grid */}
            {filteredTasks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onUpdateStatus={handleUpdateStatus}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-3">
                <Calendar className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="text-base font-bold text-slate-800">ምንም የተገኘ የስራ ስምሪት የለም</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  በተፈለገው ማጣሪያ ወይም ፍለጋ መሰረት የተመዘገበ ስምሪት አልተገኘም። እባክዎ ማጣሪያውን ይቀይሩ ወይም አዲስ ስምሪት ይፍጠሩ።
                </p>
                <button
                  onClick={handleOpenNewTaskModal}
                  className="bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-lg inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>አዲስ ስምሪት ፍጠር</span>
                </button>
              </div>
            )}

          </div>
        )}

        {/* Tab 3: Telegram AI Parser */}
        {activeTab === 'ai-parser' && (
          <TelegramBotParser onImportTask={handleImportParsedTask} />
        )}

        {/* Tab 4: Staff Directory */}
        {activeTab === 'staff' && (
          <StaffDirectory 
            staffList={staff} 
            onAddStaff={handleAddStaff} 
            onUpdateStaff={handleUpdateStaff}
            onDeleteStaff={handleDeleteStaff}
          />
        )}

        {/* Tab 5: Vehicle Fleet */}
        {activeTab === 'vehicles' && (
          <VehicleManager 
            vehicles={vehicles} 
            onAddVehicle={handleAddVehicle} 
            onUpdateVehicle={handleUpdateVehicle}
            onDeleteVehicle={handleDeleteVehicle}
          />
        )}

        {/* Tab 6: Analytics */}
        {activeTab === 'analytics' && (
          <AnalyticsDashboard tasks={tasks} staff={staff} vehicles={vehicles} polls={INITIAL_POLLS} />
        )}

        {/* Tab 7: AI Assistant Writer */}
        {activeTab === 'ai-assistant' && (
          <AiAssistant />
        )}

      </main>

      {/* Task Modal Planner */}
      <TaskPlannerModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSaveTask={handleSaveTask}
        staffList={staff}
        vehicleList={vehicles}
        taskToEdit={taskToEdit}
      />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 text-xs py-6 px-4 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-emerald-400" />
            <span className="font-bold text-slate-200">የድሬዳዋ አስተዳደር መንግሥት ኮሙኒኬሽን ጉዳዮች ቢሮ</span>
            <span className="text-slate-500">© 2026</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>የስራ ስምሪት፣ የሰው ሃብትና የተሽከርካሪዎች መቆጣጠሪያ ሲስተም</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
