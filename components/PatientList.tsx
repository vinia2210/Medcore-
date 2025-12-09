import React from 'react';
import { MOCK_PATIENTS } from '../constants';
import { Users, FileText, Activity } from 'lucide-react';

const PatientList: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Users className="h-5 w-5 text-medical-600" />
            Patient Registry
          </h2>
          <p className="text-sm text-slate-500">Real-time admission and outpatient records</p>
        </div>
        <button className="bg-medical-600 hover:bg-medical-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          + New Admission
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-slate-700 font-semibold uppercase text-xs">
            <tr>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">Patient Name</th>
              <th className="px-6 py-4">Age/Gender</th>
              <th className="px-6 py-4">Diagnosis</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Last Visit</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_PATIENTS.map((patient) => (
              <tr key={patient.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900">{patient.id}</td>
                <td className="px-6 py-4">
                  <div className="font-medium text-slate-900">{patient.name}</div>
                </td>
                <td className="px-6 py-4">{patient.age} / {patient.gender}</td>
                <td className="px-6 py-4 text-slate-700">{patient.diagnosis}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                    ${patient.status === 'Admitted' ? 'bg-red-100 text-red-800' : 
                      patient.status === 'Discharged' ? 'bg-green-100 text-green-800' : 
                      'bg-blue-100 text-blue-800'}`}>
                    {patient.status}
                  </span>
                </td>
                <td className="px-6 py-4">{patient.lastVisit}</td>
                <td className="px-6 py-4">
                  <button className="text-medical-600 hover:text-medical-800 font-medium text-xs flex items-center gap-1">
                    <FileText className="h-3 w-3" /> View EMR
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PatientList;
