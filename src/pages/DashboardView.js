import React from 'react';
import { Building2, Users, AlertCircle, CheckCircle } from 'lucide-react';
import StatCard from '../components/StatCard';

const DashboardView = ({ stats, districts, officers }) => {
  return (
    <div className="p-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          icon={Building2} 
          label="Total Districts" 
          value={stats.totalDistricts} 
          change="+2 this month" 
          color="blue" 
        />
        <StatCard 
          icon={Users} 
          label="District Officers" 
          value={stats.totalOfficers} 
          change="+5 this week" 
          color="green" 
        />
        <StatCard 
          icon={AlertCircle} 
          label="Total Issues" 
          value={stats.totalIssues} 
          change={`${stats.pendingIssues} pending`} 
          color="yellow" 
        />
        <StatCard 
          icon={CheckCircle} 
          label="Resolved Issues" 
          value={stats.resolvedIssues} 
          change={`${stats.resolutionRate}% rate`} 
          color="purple" 
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Districts */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Districts</h3>
          <div className="space-y-3">
            {districts.map(d => (
              <div key={d.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-900">{d.name}</p>
                  <p className="text-xs text-gray-500">{d.region} • {d.officers} officers</p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                  {d.issues} issues
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Officers */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Officers</h3>
          <div className="space-y-3">
            {officers.map(o => (
              <div key={o.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Users size={20} className="text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{o.name}</p>
                    <p className="text-xs text-gray-500">{o.district}</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                  {o.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
