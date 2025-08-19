import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

// No need for a helper component, we will use inline SVGs directly.

// Stat Card Component
const StatCard = ({ title, value, change, icon, iconBgColor }) => (
  <div className="flex items-center p-4 bg-white rounded-2xl shadow-sm border border-gray-200">
    <div className={`p-3 rounded-full ${iconBgColor} mr-4`}>
      {icon}
    </div>
    <div>
      <h3 className="text-sm text-gray-500 font-medium">{title}</h3>
      <p className="text-xl font-bold text-gray-900 mt-1">{value}</p>
      {change && <p className="text-xs text-green-500">{change}</p>}
    </div>
  </div>
);

// Chart Card Component
const ChartCard = ({ title, children }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 h-80 flex flex-col">
    <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
    <div className="flex-grow">
      {children}
    </div>
  </div>
);

// Leaderboard Card Component
const LeaderboardCard = ({ title, data }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex-grow">
    <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
    <div className="flex flex-col space-y-4">
      {data.map((student, index) => (
        <div key={student.id} className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-lg font-bold text-gray-500 w-6 text-center">{index + 1}</span>
            <img src={student.profilePic} alt={student.name} className="w-10 h-10 rounded-full" />
            <div>
              <p className="font-semibold text-gray-900">{student.name}</p>
              <p className="text-sm text-gray-500">{student.class}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-bold text-gray-900">{student.points} pts</p>
            <p className="text-sm text-gray-500">{student.accuracy}% Accuracy</p>
          </div>
        </div>
      ))}
    </div>
    <div className="flex justify-center mt-6">
      <button className="text-blue-600 font-medium hover:underline">View All</button>
    </div>
  </div>
);

// Top Performer Card Component
const TopPerformerCard = ({ title, name, points, icon, iconBgColor }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 text-center">
    <div className={`mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-4 ${iconBgColor}`}>
      {icon}
    </div>
    <p className="text-sm text-gray-500 font-medium">{title}</p>
    <h4 className="text-lg font-bold text-gray-900 mt-1">{name}</h4>
    <p className="text-sm text-gray-500">{points}</p>
  </div>
);

//------------------------------------------------------------------
// PAGE COMPONENTS
//-------------------------------------------------------------

// Dashboard Page Component (from previous version)
const Dashboard = ({ statData, classEnrollmentData, performanceData, leaderboardData }) => (
  <>
    <p className="text-gray-600 text-lg mb-8">Welcome back, School Admin. Here's your school's overview.</p>

    {/* Stats Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatCard
        title="TOTAL STUDENTS"
        value="245"
        change="+12% from last month"
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-blue-600">
            <path d="M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M16 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        }
        iconBgColor="bg-blue-100"
      />
      <StatCard
        title="TOTAL CLASSES"
        value="8"
        change="CBSE Board"
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-purple-600">
            <path d="M19 11H5M19 11V5M19 11V17" />
          </svg>
        }
        iconBgColor="bg-purple-100"
      />
      <StatCard
        title="AVG. PERFORMANCE"
        value="86.2%"
        change="+5% from last month"
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-teal-600">
            <path d="M18 20V10M12 20V4M6 20V14" />
          </svg>
        }
        iconBgColor="bg-teal-100"
      />
      <StatCard
        title="TOP PERFORMER"
        value="Ahan K."
        change="830 pts"
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-yellow-600">
            <path d="M12 2L12 14M22 17L12 22L2 17M22 17H2" />
          </svg>
        }
        iconBgColor="bg-yellow-100"
      />
    </div>

    {/* Charts and Leaderboard */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <ChartCard title="Class-wise Student Enrollment">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={classEnrollmentData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip />
            <Bar dataKey="students" fill="#2563eb" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Performance Distribution">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={performanceData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              fill="#8884d8"
              dataKey="students"
              label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
            >
              {performanceData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend layout="vertical" verticalAlign="middle" align="right" />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>
      <LeaderboardCard title="School Leaderboard - Top 10 Champions" data={leaderboardData.slice(0, 5)} />
    </div>

    {/* Top Performers by Metric */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <TopPerformerCard
        title="Top Scorer"
        name="Ahan Kumar"
        points="830 pts"
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-yellow-500">
            <path d="M12 2L12 14M22 17L12 22L2 17M22 17H2" />
          </svg>
        }
        iconBgColor="bg-yellow-50"
      />
      <TopPerformerCard
        title="Longest Streak"
        name="Ahan Kumar"
        points="15 days"
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-green-500">
            <path d="M18 20V10M12 20V4M6 20V14" />
          </svg>
        }
        iconBgColor="bg-green-50"
      />
      <TopPerformerCard
        title="Most Lessons"
        name="Ahan Kumar"
        points="68 lessons"
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-blue-500">
            <path d="M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M16 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        }
        iconBgColor="bg-blue-50"
      />
      <TopPerformerCard
        title="Highest Accuracy"
        name="Ahan Kumar"
        points="96%"
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-purple-500">
            <path d="M18 20V10M12 20V4M6 20V14" />
          </svg>
        }
        iconBgColor="bg-purple-50"
      />
    </div>
  </>
);

// Students Page Component
const Students = ({ studentsData }) => (
  <>
    <p className="text-gray-600 text-lg mb-8">Manage student records, view detailed profiles, and take actions.</p>
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Student List</h2>
        <button className="bg-blue-600 text-white font-medium py-2 px-4 rounded-xl shadow-md hover:bg-blue-700 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 inline mr-2">
            <path d="M12 5v14m-7-7h14" />
          </svg>
          Add Student
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Full Name</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">School</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Points</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Active</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {studentsData.map((student) => (
              <tr key={student.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  <div className="flex items-center">
                    <img src={student.profilePic} alt={student.name} className="w-8 h-8 rounded-full mr-3" />
                    {student.name}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.class}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.school}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.points}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.lastActive}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-blue-600 hover:text-blue-900 mr-4">View</button>
                  <button className="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </>
);

// Analytics Page Component
const Analytics = ({ engagementData, skillPerformanceData }) => {
  const engagementMonths = engagementData.map(item => item.name);
  const maxSessions = Math.max(...engagementData.map(item => item.sessions)) + 200;

  return (
    <>
      <p className="text-gray-600 text-lg mb-8">View detailed analytics, engagement trends, and student performance metrics.</p>

      {/* Top Analytics Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Average Session Time"
          value="24 min"
          change="+8% from last month"
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-purple-600">
              <path d="M12 20V4M6 20V14M18 20V10" />
            </svg>
          }
          iconBgColor="bg-purple-100"
        />
        <StatCard
          title="Active Students"
          value="1,156"
          change="+5% from last month"
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-teal-600">
              <path d="M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M16 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          }
          iconBgColor="bg-teal-100"
        />
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <ChartCard title="Student Engagement Trends">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="sessions" fill="#6366f1" name="Sessions" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Average Performance by Skill Area">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={skillPerformanceData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
              >
                {skillPerformanceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend layout="vertical" verticalAlign="middle" align="right" />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Month-over-Month Improvement */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex-grow">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Month-over-Month Improvement</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {skillPerformanceData.map((skill, index) => (
            <div key={index} className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-xl">
              <p className="text-sm font-medium text-gray-600">{skill.name}</p>
              <p className="text-xl font-bold text-green-600 mt-2">+{skill.improvement}%</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

// Settings Page Component
const Settings = ({ userData, onSaveSettings }) => {
  const [profile, setProfile] = useState(userData);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <p className="text-gray-600 text-lg mb-8">Update your personal information and contact details, and manage system preferences.</p>

      {/* Profile Settings */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Profile Settings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label htmlFor="fullName" className="text-sm font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={profile.fullName}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={profile.email}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={profile.phone}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <button onClick={onSaveSettings} className="bg-blue-600 text-white font-medium py-2 px-6 rounded-xl shadow-md hover:bg-blue-700 transition-colors">
            Update Profile
          </button>
        </div>
      </div>

      {/* System Settings & Notifications */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">System Settings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label htmlFor="defaultLanguage" className="text-sm font-medium text-gray-700">Default Language</label>
            <select
              id="defaultLanguage"
              name="defaultLanguage"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            >
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
            </select>
          </div>
          <div className="flex flex-col">
            <label htmlFor="timeZone" className="text-sm font-medium text-gray-700">Time Zone</label>
            <select
              id="timeZone"
              name="timeZone"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            >
              <option>UTC-5 (Eastern Time)</option>
              <option>UTC-8 (Pacific Time)</option>
            </select>
          </div>
        </div>
        <div className="mt-6">
          <h3 className="text-lg font-medium text-gray-800 mb-2">Notification Preferences</h3>
          <div className="flex items-center">
            <input type="checkbox" id="emailNotifications" className="rounded border-gray-300 text-blue-600 shadow-sm focus:ring-blue-500" defaultChecked />
            <label htmlFor="emailNotifications" className="ml-2 text-sm text-gray-700">Receive updates via email</label>
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <button className="bg-blue-600 text-white font-medium py-2 px-6 rounded-xl shadow-md hover:bg-blue-700 transition-colors">
            Save Settings
          </button>
        </div>
      </div>

      {/* Data Management */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Data Management</h2>
        <div className="flex space-x-4">
          <button className="bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-xl shadow-md hover:bg-gray-300 transition-colors">
            Export Student Data
          </button>
          <button className="bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-xl shadow-md hover:bg-gray-300 transition-colors">
            Export School Data
          </button>
        </div>
      </div>
    </>
  );
};


// Main App Component with State-based Routing
const App = () => {
  const [activePage, setActivePage] = useState('dashboard');

  // Sidebar navigation data with SVG paths
  const sidebarData = [
    {
      name: 'Dashboard', icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-3">
          <path d="M19 11H5M19 11V5M19 11V17" />
        </svg>
      ), page: 'dashboard'
    },
    {
      name: 'Leaderboard', icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-3">
          <path d="M12 2L12 14M22 17L12 22L2 17M22 17H2" />
        </svg>
      ), page: 'leaderboard'
    },
    {
      name: 'Students', icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-3">
          <path d="M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M16 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ), page: 'students'
    },
    {
      name: 'Analytics', icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-3">
          <path d="M18 20V10M12 20V4M6 20V14" />
        </svg>
      ), page: 'analytics'
    },
    {
      name: 'Settings', icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-3">
          <path d="M12 22s-2.1-2-2.1-4.2a2.1 2.1 0 014.2 0c0 2.2-2.1 4.2-2.1 4.2zM21 15.5V12a9 9 0 00-9-9" />
        </svg>
      ), page: 'settings'
    },
  ];

  // Dashboard Data (reused from previous version)
  const classEnrollmentData = [
    { name: 'Class 1', students: 50 },
    { name: 'Class 2', students: 45 },
    { name: 'Class 3', students: 35 },
    { name: 'Class 4', students: 40 },
    { name: 'Class 5', students: 25 },
    { name: 'Class 6', students: 30 },
    { name: 'Class 7', students: 48 },
    { name: 'Class 8', students: 55 },
  ];
  const performanceData = [
    { name: 'Excellent (90-100%)', students: 45, color: '#34d399' },
    { name: 'Good (80-89%)', students: 60, color: '#facc15' },
    { name: 'Average (70-79%)', students: 80, color: '#f97316' },
    { name: 'Needs Improvement (<70%)', students: 60, color: '#ef4444' },
  ];
  const leaderboardData = [
    { id: 1, name: 'Ahan Kumar', class: 'Class 2', points: 830, accuracy: 98, streak: 88, profilePic: 'https://placehold.co/40x40/60a5fa/ffffff?text=AK' },
    { id: 2, name: 'Flower Girl', class: 'Class 3', points: 295, accuracy: 94, streak: 45, profilePic: 'https://placehold.co/40x40/c084fc/ffffff?text=FG' },
    { id: 3, name: '12 June Child', class: 'Class 5', points: 190, accuracy: 95, streak: 30, profilePic: 'https://placehold.co/40x40/f87171/ffffff?text=JC' },
    { id: 4, name: 'Eva', class: 'Class 3', points: 145, accuracy: 90, streak: 29, profilePic: 'https://placehold.co/40x40/4ade80/ffffff?text=E' },
    { id: 5, name: 'Sophia Kim', class: 'Class 2', points: 138, accuracy: 88, streak: 20, profilePic: 'https://placehold.co/40x40/38bdf8/ffffff?text=SK' },
    { id: 6, name: 'James Wilson', class: 'Class 6', points: 132, accuracy: 85, streak: 24, profilePic: 'https://placehold.co/40x40/a78bfa/ffffff?text=JW' },
    { id: 7, name: 'Olivia Davis', class: 'Class 5', points: 128, accuracy: 84, streak: 22, profilePic: 'https://placehold.co/40x40/f472b6/ffffff?text=OD' },
    { id: 8, name: 'Liam Garcia', class: 'Class 1', points: 120, accuracy: 80, streak: 20, profilePic: 'https://placehold.co/40x40/c026d3/ffffff?text=LG' },
  ];

  // Students Page Data
  const studentsData = [
    { id: 1, name: 'Ahan Kumar', class: 'Class 2', school: 'Greenwood Elementary', points: 830, lastActive: '2 days ago', profilePic: 'https://placehold.co/40x40/60a5fa/ffffff?text=AK' },
    { id: 2, name: 'Flower Girl', class: 'Class 3', school: 'Greenwood Elementary', points: 295, lastActive: '1 day ago', profilePic: 'https://placehold.co/40x40/c084fc/ffffff?text=FG' },
    { id: 3, name: '12 June Child Test', class: 'Class 5', school: 'Greenwood Elementary', points: 190, lastActive: '4 days ago', profilePic: 'https://placehold.co/40x40/f87171/ffffff?text=JC' },
    { id: 4, name: 'Eva', class: 'Class 3', school: 'Greenwood Elementary', points: 145, lastActive: '3 hours ago', profilePic: 'https://placehold.co/40x40/4ade80/ffffff?text=E' },
  ];

  // Analytics Page Data
  const engagementData = [
    { name: 'Jan', sessions: 400 },
    { name: 'Feb', sessions: 300 },
    { name: 'Mar', sessions: 200 },
    { name: 'Apr', sessions: 278 },
    { name: 'May', sessions: 189 },
    { name: 'Jun', sessions: 239 },
    { name: 'Jul', sessions: 349 },
    { name: 'Aug', sessions: 400 },
  ];
  const skillPerformanceData = [
    { name: 'Vocabulary', value: 82, improvement: 5, color: '#facc15' },
    { name: 'Grammar', value: 78, improvement: 8, color: '#f97316' },
    { name: 'Pronunciation', value: 76, improvement: 12, color: '#ef4444' },
    { name: 'Listening', value: 85, improvement: 3, color: '#34d399' },
    { name: 'Speaking', value: 74, improvement: 15, color: '#60a5fa' },
  ];

  // Settings Page Data
  const [userData, setUserData] = useState({
    fullName: 'Admin User',
    email: 'admin@example.com',
    phone: '+1-555-0123'
  });

  const getPageTitle = (page) => {
    switch (page) {
      case 'dashboard': return 'Greenwood Elementary School';
      case 'students': return 'Students';
      case 'analytics': return 'Analytics';
      case 'settings': return 'Settings';
      case 'leaderboard': return 'School Leaderboard';
      default: return 'Dashboard';
    }
  };

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard
          classEnrollmentData={classEnrollmentData}
          performanceData={performanceData}
          leaderboardData={leaderboardData}
        />;
      case 'students':
        return <Students studentsData={studentsData} />;
      case 'analytics':
        return <Analytics engagementData={engagementData} skillPerformanceData={skillPerformanceData} />;
      case 'settings':
        return <Settings userData={userData} />;
      case 'leaderboard':
        return <LeaderboardCard title="School Leaderboard - Top 10 Champions" data={leaderboardData} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex font-sans bg-gray-50 min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-white p-6 rounded-r-3xl shadow-lg border-r border-gray-200 flex flex-col">
        <div className="flex items-center space-x-2 mb-8">
          <img src="https://placehold.co/40x40/000000/ffffff?text=SG" alt="Logo" className="w-10 h-10 rounded-xl" />
          <span className="font-bold text-xl text-gray-800">SpeakGenie</span>
        </div>
        <nav className="flex-grow">
          <ul className="space-y-2">
            {sidebarData.map((item) => (
              <li key={item.page}>
                <button
                  onClick={() => setActivePage(item.page)}
                  className={`flex items-center w-full p-3 rounded-xl transition-colors duration-200 ${activePage === item.page ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  {item.icon}
                  <span className="font-medium">{item.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center p-4 mt-auto rounded-xl bg-blue-50 border border-blue-200">
          <img src="https://placehold.co/40x40/9ca3af/ffffff?text=SA" alt="Admin" className="w-10 h-10 rounded-full" />
          <div className="ml-3">
            <p className="font-semibold text-gray-800 text-sm">School Admin</p>
            <p className="text-gray-500 text-xs">Greenwood Elementary</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">{getPageTitle(activePage)}</h1>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-500">
              <span className="block">Last updated:</span>
              <span className="font-medium text-gray-800">12/08/2025, 15:46:57</span>
            </div>
            <button className="p-2 rounded-full bg-white text-gray-600 border border-gray-300 hover:bg-gray-100 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M21 11.5a1.2 1.2 0 00-1.2-1.2H4.2a1.2 1.2 0 00-1.2 1.2v7a1.2 1.2 0 001.2 1.2h15.6a1.2 1.2 0 001.2-1.2v-7zM20 5H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V7a2 2 0 00-2-2zM8 12h8" />
              </svg>
            </button>
            <button className="p-2 rounded-full bg-white text-gray-600 border border-gray-300 hover:bg-gray-100 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M12 22s-2.1-2-2.1-4.2a2.1 2.1 0 014.2 0c0 2.2-2.1 4.2-2.1 4.2zM21 15.5V12a9 9 0 00-9-9" />
              </svg>
            </button>
          </div>
        </header>
        {renderPage()}
      </main>
    </div>
  );
};

export default App;
