import React, { useState } from 'react';
import { X, CheckCircle, MapPin, Building2, Clock, Users, Eye, MessageCircle, AlertTriangle } from 'lucide-react';
import { getStatusColor, getPriorityColor } from '../utils/helpers';

const IssueDetailModal = ({ issue, onClose, onUpdate, departments }) => {
  const [localStatus, setLocalStatus] = useState(issue?.status || 'pending');
  const [localAssignedTo, setLocalAssignedTo] = useState(issue?.assignedTo || '');
  const [localPriority, setLocalPriority] = useState(issue?.priority || 'medium');

  if (!issue) return null;

  const handleUpdate = () => {
    onUpdate(issue.id, {
      status: localStatus,
      assignedTo: localAssignedTo,
      priority: localPriority
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b flex items-center justify-between sticky top-0 bg-white z-10">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-1">{issue.title}</h3>
            <p className="text-sm text-gray-500">Issue #{issue.id} • {issue.category}</p>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          {/* Images */}
          <div className="mb-6">
            <div className="grid grid-cols-3 gap-2">
              {issue.images.map((img, idx) => (
                <img key={idx} src={img} alt={`Issue ${idx + 1}`} className="w-full h-40 object-cover rounded-lg" />
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h4 className="text-sm font-bold text-gray-900 mb-2">Description</h4>
            <p className="text-gray-700 leading-relaxed">{issue.description}</p>
          </div>

          {/* Issue Details */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="text-sm font-bold text-gray-900 mb-3">Issue Information</h4>
              <div className="space-y-3">
                <DetailRow icon={MapPin} label="Location" value={issue.location} />
                <DetailRow icon={Building2} label="District" value={issue.district} />
                <DetailRow icon={Clock} label="Reported" value={new Date(issue.reportedDate).toLocaleString()} />
                <DetailRow icon={Users} label="Reported By" value={issue.reportedBy} />
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-gray-900 mb-3">Engagement</h4>
              <div className="space-y-3">
                <DetailRow icon={Eye} label="Views" value={issue.views} />
                <DetailRow icon={MessageCircle} label="Comments" value={issue.comments} />
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                    <AlertTriangle size={16} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Priority</p>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded border ${getPriorityColor(issue.priority)}`}>
                      {issue.priority.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Update Section */}
          <div className="border-t pt-6">
            <h4 className="text-sm font-bold text-gray-900 mb-4">Update Issue Status</h4>
            
            <div className="grid grid-cols-3 gap-4 mb-4">
              {/* Status */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                <select 
                  value={localStatus}
                  onChange={(e) => setLocalStatus(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none"
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>

              {/* Assign To */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Assign To</label>
                <select 
                  value={localAssignedTo}
                  onChange={(e) => setLocalAssignedTo(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none"
                >
                  <option value="">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              {/* Priority */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Priority</label>
                <select 
                  value={localPriority}
                  onChange={(e) => setLocalPriority(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button 
                onClick={onClose}
                className="flex-1 px-6 py-3 border-2 border-gray-200 rounded-lg font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button 
                onClick={handleUpdate}
                className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 flex items-center justify-center gap-2"
              >
                <CheckCircle size={20} />
                Update Issue
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const DetailRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-3">
    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
      <Icon size={16} className="text-gray-600" />
    </div>
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm font-medium text-gray-900">{value}</p>
    </div>
  </div>
);

export default IssueDetailModal;

