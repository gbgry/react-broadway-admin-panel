

// const DashboardPage = () => {
//   return (
//     <div className="space-y-6">
//       <Heading pageTitle="Dashboard" />

import { useState } from 'react';
import { Heading } from "../../assets/practice/MyHeading"

interface StatCard {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  icon: string;
  bgColor: string;
}

interface ActivityItem {
  id: string;
  user: string;
  action: string;
  time: string;
  avatar: string;
}

interface QuickAction {
  id: string;
  title: string;
  icon: string;
  color: string;
  onClick: () => void;
}

export const DashBoard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('7d');

  const statCards: StatCard[] = [
    {
      title: 'Total Users',
      value: '1,234',
      change: '+12.5%',
      changeType: 'increase',
      icon: '👥',
      bgColor: 'bg-blue-100 dark:bg-blue-900'
    },
    {
      title: 'Total Posts',
      value: '567',
      change: '+8.2%',
      changeType: 'increase',
      icon: '📄',
      bgColor: 'bg-green-100 dark:bg-green-900'
    },
    {
      title: 'Page Views',
      value: '89,012',
      change: '+23.1%',
      changeType: 'increase',
      icon: '👁️',
      bgColor: 'bg-yellow-100 dark:bg-yellow-900'
    },
    {
      title: 'Revenue',
      value: '$12,345',
      change: '-2.4%',
      changeType: 'decrease',
      icon: '💰',
      bgColor: 'bg-red-100 dark:bg-red-900'
    }
  ];

  const recentActivity: ActivityItem[] = [
    {
      id: '1',
      user: 'John Doe',
      action: 'New user registered',
      time: '2 minutes ago',
      avatar: '👤'
    },
    {
      id: '2',
      user: 'Jane Smith',
      action: 'New post published',
      time: '15 minutes ago',
      avatar: '👩'
    },
    {
      id: '3',
      user: 'Admin',
      action: 'Settings updated',
      time: '1 hour ago',
      avatar: '⚙️'
    },
    {
      id: '4',
      user: 'Mike Johnson',
      action: 'Comment added',
      time: '2 hours ago',
      avatar: '👨'
    }
  ];

  const quickActions: QuickAction[] = [
    {
      id: '1',
      title: 'New Post',
      icon: '➕',
      color: 'bg-blue-50 hover:bg-blue-100 dark:bg-blue-900 dark:hover:bg-blue-800',
      onClick: () => console.log('Create new post')
    },
    {
      id: '2',
      title: 'Add User',
      icon: '👤',
      color: 'bg-green-50 hover:bg-green-100 dark:bg-green-900 dark:hover:bg-green-800',
      onClick: () => console.log('Add new user')
    },
    {
      id: '3',
      title: 'View Stats',
      icon: '📊',
      color: 'bg-yellow-50 hover:bg-yellow-100 dark:bg-yellow-900 dark:hover:bg-yellow-800',
      onClick: () => console.log('View statistics')
    },
    {
      id: '4',
      title: 'Settings',
      icon: '⚙️',
      color: 'bg-purple-50 hover:bg-purple-100 dark:bg-purple-900 dark:hover:bg-purple-800',
      onClick: () => console.log('Open settings')
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Heading pageTitle="Dashboard" />
        <div className="flex items-center space-x-2">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            <option value="24h">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow dark:bg-gray-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <span className="text-2xl">{stat.icon}</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                  <p className="text-2xl font-semibold text-gray-900 dark:text-white">{stat.value}</p>
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <span className={`text-sm font-medium ${
                stat.changeType === 'increase' 
                  ? 'text-green-600 dark:text-green-400' 
                  : 'text-red-600 dark:text-red-400'
              }`}>
                {stat.change}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                from last period
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Placeholder */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow dark:bg-gray-800">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Analytics Overview</h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="text-center">
              <span className="text-4xl mb-2 block">📈</span>
              <p className="text-gray-500 dark:text-gray-400">Chart visualization will go here</p>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">Integrate with Chart.js or similar library</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center text-sm">
                    {activity.avatar}
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.action}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <button
              key={action.id}
              onClick={action.onClick}
              className={`p-4 text-center rounded-lg transition-colors ${action.color}`}
            >
              <span className="text-2xl mb-2 block">{action.icon}</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{action.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Additional Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">System Status</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">API Server</span>
              <span className="flex items-center text-sm text-green-600 dark:text-green-400">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Operational
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Database</span>
              <span className="flex items-center text-sm text-green-600 dark:text-green-400">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Connected
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Storage</span>
              <span className="flex items-center text-sm text-yellow-600 dark:text-yellow-400">
                <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                78% Used
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Top Pages</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">/dashboard</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">2,341 views</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">/users</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">1,892 views</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">/settings</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">1,234 views</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};