import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Role } from './types';
import PatientList from './components/PatientList';
import Inventory from './components/Inventory';
import Financials from './components/Financials';
import DiagnosisChat from './components/DiagnosisChat';
import { LayoutDashboard, Users, Package, CreditCard, Stethoscope, ChevronDown, Bell, Search, Activity } from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState<'patients' | 'inventory' | 'finance' | 'assistant'>('patients');
  const [userRole, setUserRole] = useState<Role>(Role.ADMIN);
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  // Define access control for navigation
  const canAccess = (tab: string) => {
    if (userRole === Role.ADMIN) return true;
    if (userRole === Role.FINANCE) return tab === 'finance' || tab === 'inventory';
    if (userRole === Role.DOCTOR) return tab === 'patients' || tab === 'inventory' || tab === 'assistant';
    return false;
  };

  const navItems = [
    { id: 'patients', label: 'Patient Management', icon: Users, show: canAccess('patients') },
    { id: 'inventory', label: 'Pharmacy Inventory', icon: Package, show: canAccess('inventory') },
    { id: 'finance', label: 'Billing & Finance', icon: CreditCard, show: canAccess('finance') },
    { id: 'assistant', label: 'Diagnosis Assistant', icon: Stethoscope, show: canAccess('assistant') },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col fixed h-full z-10">
        <div className="h-16 flex items-center gap-3 px-6 border-b border-slate-800">
          <div className="w-8 h-8 bg-medical-500 rounded-lg flex items-center justify-center text-white">
            <Activity className="h-5 w-5" />
          </div>
          <span className="font-bold text-white text-lg tracking-tight">MedCore ERP</span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.filter(item => item.show).map((item) => {
             const Icon = item.icon;
             return (
               <button
                 key={item.id}
                 onClick={() => setActiveTab(item.id as any)}
                 className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors
                   ${activeTab === item.id 
                     ? 'bg-medical-600 text-white shadow-lg shadow-medical-900/20' 
                     : 'hover:bg-slate-800 hover:text-white'}`}
               >
                 <Icon className="h-5 w-5" />
                 {item.label}
               </button>
             );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800 rounded-xl p-4">
             <div className="flex items-center gap-3 mb-3">
               <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-medical-400 to-indigo-500 flex items-center justify-center text-white font-bold text-xs">
                 {userRole.charAt(0)}
               </div>
               <div>
                 <p className="text-xs font-medium text-slate-400">Signed in as</p>
                 <p className="text-sm font-bold text-white">{userRole}</p>
               </div>
             </div>
             
             {/* Role Switcher for Demo */}
             <div className="relative">
               <button 
                 onClick={() => setShowRoleMenu(!showRoleMenu)}
                 className="w-full flex items-center justify-between bg-slate-900 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white transition-colors border border-slate-700"
               >
                 Switch Role
                 <ChevronDown className="h-3 w-3" />
               </button>
               
               {showRoleMenu && (
                 <div className="absolute bottom-full left-0 w-full mb-2 bg-white rounded-lg shadow-xl overflow-hidden border border-slate-200 z-20">
                    {Object.values(Role).map(r => (
                      <button
                        key={r}
                        onClick={() => {
                          setUserRole(r);
                          setShowRoleMenu(false);
                          // Reset to a safe tab
                          if (r === Role.FINANCE) setActiveTab('finance');
                          else if (r === Role.DOCTOR) setActiveTab('patients');
                          else setActiveTab('patients');
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        {r}
                      </button>
                    ))}
                 </div>
               )}
             </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 min-h-screen flex flex-col">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-20 px-8 flex items-center justify-between shadow-sm">
          <h1 className="text-xl font-bold text-slate-800 capitalize">
            {navItems.find(i => i.id === activeTab)?.label}
          </h1>

          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search records..." 
                className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-medical-500 w-64"
              />
            </div>
            <button className="relative text-slate-500 hover:text-slate-700 transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>

        {/* Dynamic View Content */}
        <div className="p-8 flex-1 overflow-auto">
          {activeTab === 'patients' && <PatientList />}
          {activeTab === 'inventory' && <Inventory userRole={userRole} />}
          {activeTab === 'finance' && <Financials />}
          {activeTab === 'assistant' && <DiagnosisChat />}
        </div>
      </main>
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);