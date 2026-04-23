import React, { useState, useEffect } from 'react';
import { adminLogout, getDashboardStats, getJobs, getWorkers, getEmployerInquiries, getContactMessages } from '../firebase/services';
import JobsManager from './JobsManager';
import WorkersManager from './WorkersManager';
import EmployersManager from './EmployersManager';
import ContactsManager from './ContactsManager';

const AdminDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({ totalJobs: 0, totalWorkers: 0, totalEmployers: 0, unreadMessages: 0 });
  const [jobs, setJobs] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [employers, setEmployers] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    
    const statsData = await getDashboardStats();
    if (statsData.success) setStats(statsData.data);
    
    const jobsData = await getJobs();
    if (jobsData.success) setJobs(jobsData.data);
    
    const workersData = await getWorkers();
    if (workersData.success) setWorkers(workersData.data);
    
    const employersData = await getEmployerInquiries();
    if (employersData.success) setEmployers(employersData.data);
    
    const contactsData = await getContactMessages();
    if (contactsData.success) setContacts(contactsData.data);
    
    setLoading(false);
  };

  const handleLogout = async () => {
    await adminLogout();
    onLogout();
  };

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊' },
    { id: 'jobs', name: 'Jobs', icon: '💼', count: stats.totalJobs },
    { id: 'workers', name: 'Workers', icon: '👷', count: stats.totalWorkers },
    { id: 'employers', name: 'Employers', icon: '🏢', count: stats.totalEmployers },
    { id: 'contacts', name: 'Messages', icon: '📧', count: stats.unreadMessages },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#c9a84c] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8f4]">
      {/* Header */}
      <header className="bg-[#0a1628] text-white sticky top-0 z-20">
        <div className="flex justify-between items-center px-6 py-4">
          <div>
            <h1 className="text-xl font-bold">AL-Haosla Admin Panel</h1>
            <p className="text-xs text-white/50">Welcome, {user?.email}</p>
          </div>
          <button onClick={handleLogout} className="bg-red-600 px-4 py-2 rounded-lg text-sm hover:bg-red-700 transition">
            Logout
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex overflow-x-auto bg-white shadow-sm sticky top-[73px] z-10">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 text-sm font-medium transition-all ${
              activeTab === tab.id
                ? 'border-b-2 border-[#c9a84c] text-[#c9a84c]'
                : 'text-gray-500 hover:text-[#0a1628]'
            }`}
          >
            <span>{tab.icon}</span>
            {tab.name}
            {tab.count > 0 && (
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                tab.id === 'contacts' && tab.count > 0 ? 'bg-red-500 text-white' : 'bg-gray-200'
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'dashboard' && (
          <div>
            <h2 className="text-2xl font-['Playfair_Display'] text-[#0a1628] mb-6">Dashboard Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-[#c9a84c]">
                <div className="text-3xl mb-2">💼</div>
                <div className="text-2xl font-bold text-[#0a1628]">{stats.totalJobs}</div>
                <div className="text-gray-500 text-sm">Total Jobs</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-[#c9a84c]">
                <div className="text-3xl mb-2">👷</div>
                <div className="text-2xl font-bold text-[#0a1628]">{stats.totalWorkers}</div>
                <div className="text-gray-500 text-sm">Worker Registrations</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-[#c9a84c]">
                <div className="text-3xl mb-2">🏢</div>
                <div className="text-2xl font-bold text-[#0a1628]">{stats.totalEmployers}</div>
                <div className="text-gray-500 text-sm">Employer Inquiries</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-red-500">
                <div className="text-3xl mb-2">📧</div>
                <div className="text-2xl font-bold text-red-600">{stats.unreadMessages}</div>
                <div className="text-gray-500 text-sm">Unread Messages</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'jobs' && <JobsManager jobs={jobs} refreshData={loadData} />}
        {activeTab === 'workers' && <WorkersManager workers={workers} refreshData={loadData} />}
        {activeTab === 'employers' && <EmployersManager employers={employers} refreshData={loadData} />}
        {activeTab === 'contacts' && <ContactsManager contacts={contacts} refreshData={loadData} />}
      </div>
    </div>
  );
};

export default AdminDashboard;