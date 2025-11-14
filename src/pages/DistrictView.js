import React from 'react';
import { Plus, Building2, Edit, Ban } from 'lucide-react';

const DistrictsView = ({ districts }) => {
  return (
    <div className="p-8">
      <div className="bg-white rounded-2xl shadow-sm">
        <div className="p-6 border-b flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900">All Districts</h3>
            <p className="text-sm text-gray-500">{districts.length} districts registered</p>
          </div>
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2">
            <Plus size={20} />
            Add District
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">District Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Region</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Officers</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Issues</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {districts.map(d => (
                <tr key={d.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Building2 className="text-green-600" size={20} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{d.name}</p>
                        <p className="text-xs text-gray-500">District Assembly</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{d.region}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">{d.officers}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">{d.issues}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold uppercase">
                      {d.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                        <Ban size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DistrictsView;