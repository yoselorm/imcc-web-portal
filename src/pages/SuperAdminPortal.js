import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import DashboardView from '../pages/DashboardView';
import DistrictsView from '../pages/DistrictView';
import OfficersView from '../pages/OfficersView';
import IssuesView from '../pages/IssuesView';
import AddOfficerModal from '../components/AddOfficerModal';
import IssueDetailModal from '../components/IssueDetailModal';
import { mockData } from '../data/mockData';

const SuperAdminPortal = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showAddOfficerModal, setShowAddOfficerModal] = useState(false);
  const [showIssueDetailModal, setShowIssueDetailModal] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [issues, setIssues] = useState(mockData.issues);

  const handleViewIssue = (issue) => {
    setSelectedIssue(issue);
    setShowIssueDetailModal(true);
  };

  const handleUpdateIssue = (issueId, updates) => {
    setIssues(issues.map(issue => 
      issue.id === issueId ? { ...issue, ...updates } : issue
    ));
    setShowIssueDetailModal(false);
    alert('Issue updated successfully!');
  };

  const renderView = () => {
    const viewProps = {
      stats: mockData.stats,
      districts: mockData.districts,
      officers: mockData.officers,
      issues,
      setShowAddOfficerModal,
      handleViewIssue
    };

    switch(currentView) {
      case 'dashboard': return <DashboardView {...viewProps} />;
      case 'districts': return <DistrictsView {...viewProps} />;
      case 'officers': return <OfficersView {...viewProps} />;
      case 'issues': return <IssuesView {...viewProps} />;
      case 'analytics': return <div className="p-8"><h2 className="text-2xl font-bold">Analytics View</h2></div>;
      case 'settings': return <div className="p-8"><h2 className="text-2xl font-bold">Settings View</h2></div>;
      default: return <DashboardView {...viewProps} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar 
        sidebarOpen={sidebarOpen} 
        currentView={currentView}
        setCurrentView={setCurrentView}
      />
      <div className={`${sidebarOpen ? 'ml-64' : 'ml-20'} transition-all duration-300`}>
        <Header 
          currentView={currentView}
          setSidebarOpen={setSidebarOpen}
          sidebarOpen={sidebarOpen}
        />
        {renderView()}
      </div>
      {showAddOfficerModal && (
        <AddOfficerModal 
          onClose={() => setShowAddOfficerModal(false)}
          districts={mockData.districts}
          departments={mockData.departments}
        />
      )}
      {showIssueDetailModal && selectedIssue && (
        <IssueDetailModal 
          issue={selectedIssue}
          onClose={() => setShowIssueDetailModal(false)}
          onUpdate={handleUpdateIssue}
          departments={mockData.departments}
        />
      )}
    </div>
  );
};

export default SuperAdminPortal;