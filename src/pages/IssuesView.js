import React, { useState } from 'react';
import { Search, Download, AlertCircle, MapPin, Eye, MessageCircle } from 'lucide-react';
import { getStatusColor, getPriorityColor, getTimeAgo } from '../utils/helpers';

const IssuesView = ({ issues, handleViewIssue }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [issueFilter, setIssueFilter] = useState('all');

  const filteredIssues = issueFilter === 'all' 
    ? issues 
    : issues.filter(issue => issue.status === issueFilter);

  return (
    <div className="p-8">
      <div className="bg-white rounded-2xl shadow-sm">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900">All Reported Issues</h3>
              <p className="text-sm text-gray-500">{filteredIssues.length} issues found</p>
            </div>
            {/* <button className="px-4 py-2 border-2 border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <Download size={18} />
              Export
            </button> */}
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 mb-4">
            {[
              { id: 'all', label: 'All Issues', count: issues.length },
              { id: 'pending', label: 'Pending', count: issues.filter(i => i.status === 'pending').length },
              { id: 'in-progress', label: 'In Progress', count: issues.filter(i => i.status === 'in-progress').length },
              { id: 'resolved', label: 'Resolved', count: issues.filter(i => i.status === 'resolved').length }
            ].map(filter => (
              <button
                key={filter.id}
                onClick={() => setIssueFilter(filter.id)}
                className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all ${
                  issueFilter === filter.id 
                    ? 'bg-green-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter.label}
                {/* <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                  issueFilter === filter.id ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {filter.count}
                </span> */}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search issues by title, location, or district..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Issues Grid */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredIssues.filter(issue =>
              issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              issue.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
              issue.district.toLowerCase().includes(searchQuery.toLowerCase())
            ).map(issue => (
              <div
                key={issue.id}
                onClick={() => handleViewIssue(issue)}
                className="bg-white border-2 border-gray-200 rounded-xl p-4 hover:border-green-500 cursor-pointer transition-all hover:shadow-md"
              >
                {/* Priority Bar */}
                {issue.priority === 'high' && (
                  <div className="h-1 bg-red-500 -mx-4 -mt-4 mb-3 rounded-t-xl" />
                )}

                {/* Header */}
                <div className="flex items-start gap-3 mb-3">
                  <img
                    src={issue.images[0]}
                    alt={issue.title}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="font-bold text-gray-900 text-sm line-clamp-2">{issue.title}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(issue.status)}`}>
                        {issue.status.replace('-', ' ').toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mb-1">{issue.category}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{issue.description}</p>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-xs text-gray-500 mb-3 pb-3 border-b">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <MapPin size={12} />
                      {issue.district}
                    </span>
                    <span>{getTimeAgo(issue.reportedDate)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1">
                      <Eye size={12} />
                      {issue.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle size={12} />
                      {issue.comments}
                    </span>
                  </div>
                </div>

                {/* Assignment Status */}
                <div className="flex items-center justify-between">
                  {issue.assignedTo ? (
                    <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded">
                      ✓ {issue.assignedTo}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-gray-500">
                      Not assigned
                    </span>
                  )}
                  <span className={`text-xs font-bold px-2 py-1 rounded border ${getPriorityColor(issue.priority)}`}>
                    {issue.priority.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filteredIssues.length === 0 && (
            <div className="text-center py-12">
              <AlertCircle className="mx-auto text-gray-300 mb-4" size={64} />
              <h3 className="text-xl font-bold text-gray-900 mb-2">No Issues Found</h3>
              <p className="text-gray-500">Try adjusting your filters or search query</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IssuesView;