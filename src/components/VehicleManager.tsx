import React, { useState } from 'react';
import { Vehicle } from '../types';
import { Car, Plus, ShieldCheck, CheckCircle2, Wrench, Navigation, Fuel, KeyRound, Edit, Trash2, X } from 'lucide-react';

interface VehicleManagerProps {
  vehicles: Vehicle[];
  onAddVehicle: (v: Vehicle) => void;
  onUpdateVehicle?: (v: Vehicle) => void;
  onDeleteVehicle?: (vehicleId: string) => void;
}

export const VehicleManager: React.FC<VehicleManagerProps> = ({
  vehicles,
  onAddVehicle,
  onUpdateVehicle,
  onDeleteVehicle,
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [plate, setPlate] = useState('DD-');
  const [driver, setDriver] = useState('');
  const [type, setType] = useState<Vehicle['type']>('minibus');
  const [status, setStatus] = useState<Vehicle['status']>('available');

  const openAddModal = () => {
    setName('');
    setPlate('DD-');
    setDriver('');
    setType('minibus');
    setStatus('available');
    setIsAddModalOpen(true);
  };

  const openEditModal = (v: Vehicle) => {
    setEditingVehicle(v);
    setName(v.name);
    setPlate(v.plateNumber);
    setDriver(v.driverName);
    setType(v.type);
    setStatus(v.status);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !driver) return;

    const newVeh: Vehicle = {
      id: `veh-${Date.now()}`,
      name,
      plateNumber: plate,
      driverName: driver,
      type,
      status: 'available',
    };

    onAddVehicle(newVeh);
    setIsAddModalOpen(false);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVehicle || !name || !driver) return;

    const updated: Vehicle = {
      ...editingVehicle,
      name,
      plateNumber: plate,
      driverName: driver,
      type,
      status,
    };

    if (onUpdateVehicle) {
      onUpdateVehicle(updated);
    }
    setEditingVehicle(null);
  };

  const vehicleTypeBadges = {
    minibus: 'ሚኒባስ ሰርቪስ (Minibus)',
    pickup: 'ፒክአፕ / ካብ (Pickup)',
    sedan: 'የአመራር መኪና (Sedan)',
    service: 'የመስክ ሰርቪስ (Service)',
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Top Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Car className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-bold text-slate-900">
              የተሽከርካሪዎችና የሹፌሮች ምደባ ማኔጀር ({vehicles.length})
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            ለጋዜጠኞችና ለቀረፃ ቡድኖች የተመደቡ የቢሮና የኪራይ ተሽከርካሪዎችና የተመደቡ ሹፌሮች ዝርዝር
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-md hover:shadow-emerald-600/20 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>አዲስ ተሽከርካሪ መዝግብ</span>
        </button>
      </div>

      {/* Vehicles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {vehicles.map((v) => (
          <div
            key={v.id}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                  {vehicleTypeBadges[v.type] || v.type}
                </span>
                
                <div className="flex items-center gap-1.5">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    v.status === 'assigned'
                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                      : v.status === 'maintenance'
                      ? 'bg-rose-100 text-rose-800 border-rose-300'
                      : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  }`}>
                    {v.status === 'assigned' ? 'በስራ ላይ' : v.status === 'maintenance' ? 'ጋራዥ' : 'ዝግጁ'}
                  </span>

                  <button
                    onClick={() => openEditModal(v)}
                    title="በእጅ ማስተካከያ (Edit Vehicle)"
                    className="p-1 rounded bg-slate-100 hover:bg-indigo-100 text-slate-600 hover:text-indigo-700 transition-all"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>

                  {onDeleteVehicle && (
                    <button
                      onClick={() => onDeleteVehicle(v.id)}
                      title="ተሽከርካሪውን ሰርዝ"
                      className="p-1 rounded bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <h3 className="text-base font-extrabold text-slate-900 mb-1">
                {v.name}
              </h3>
              
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-600 mb-4">
                <span className="bg-slate-100 border border-slate-300 px-2 py-0.5 rounded text-slate-800">
                  {v.plateNumber}
                </span>
              </div>

              {/* Assigned Driver */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-slate-400" />
                    <span>የተመደበ ሹፌር፦</span>
                  </span>
                  <span className="font-bold text-slate-900 text-sm">{v.driverName}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 mt-4 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1 text-slate-600">
                <Navigation className="w-3.5 h-3.5 text-emerald-600" />
                <span>የድሬዳዋና ገጠር መስመሮች</span>
              </span>
              <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                ይሰራል
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-md w-full p-6 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200">
              <h3 className="text-base font-bold text-slate-900">
                አዲስ ተሽከርካሪ መመዝገቢያ
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">የተሽከርካሪው ስም / አይነት *</label>
                <input
                  type="text"
                  required
                  placeholder="ምሳሌ፦ ኮድ 06 ፒክአፕ / ሚኒባስ ሰርቪስ"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">የታርጋ ቁጥር</label>
                <input
                  type="text"
                  placeholder="ምሳሌ፦ DD-06-3421"
                  value={plate}
                  onChange={(e) => setPlate(e.target.value)}
                  className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3 py-2 font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">የሹፌሩ ስም *</label>
                <input
                  type="text"
                  required
                  placeholder="ምሳሌ፦ ዳንኤል (ዳኙ) / አሰፋ"
                  value={driver}
                  onChange={(e) => setDriver(e.target.value)}
                  className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3 py-2 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">የመኪናው ዘርፍ</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as Vehicle['type'])}
                  className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3 py-2 font-medium"
                >
                  <option value="minibus">ሚኒባስ (Minibus)</option>
                  <option value="pickup">ፒክአፕ / ካብ (Pickup 06)</option>
                  <option value="service">የመስክ ሰርቪስ (Service)</option>
                  <option value="sedan">የአመራር መኪና (Sedan)</option>
                </select>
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

      {/* Edit Modal (በእጅ ማስተካከያ) */}
      {editingVehicle && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-md w-full p-6 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Edit className="w-4 h-4 text-emerald-600" />
                <span>የተሽከርካሪ መረጃ በእጅ ማስተካከያ (Edit Vehicle)</span>
              </h3>
              <button onClick={() => setEditingVehicle(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">የተሽከርካሪው ስም / አይነት *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3 py-2 font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">የታርጋ ቁጥር</label>
                <input
                  type="text"
                  value={plate}
                  onChange={(e) => setPlate(e.target.value)}
                  className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3 py-2 font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">የሹፌሩ ስም *</label>
                <input
                  type="text"
                  required
                  value={driver}
                  onChange={(e) => setDriver(e.target.value)}
                  className="w-full bg-slate-50 text-sm border border-slate-300 rounded-lg px-3 py-2 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">የመኪናው ዘርፍ</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as Vehicle['type'])}
                    className="w-full bg-slate-50 text-xs border border-slate-300 rounded-lg px-2.5 py-2 font-medium"
                  >
                    <option value="minibus">ሚኒባስ (Minibus)</option>
                    <option value="pickup">ፒክአፕ / ካብ (Pickup 06)</option>
                    <option value="service">የመስክ ሰርቪስ (Service)</option>
                    <option value="sedan">የአመራር መኪና (Sedan)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">ሁኔታ (Status)</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as Vehicle['status'])}
                    className="w-full bg-slate-50 text-xs border border-slate-300 rounded-lg px-2.5 py-2 font-medium"
                  >
                    <option value="available">ዝግጁ (Available)</option>
                    <option value="assigned">በስራ ላይ (Assigned)</option>
                    <option value="maintenance">ጋራዥ (Maintenance)</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingVehicle(null)}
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

