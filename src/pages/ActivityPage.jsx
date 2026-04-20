import { useState } from 'react';
import { Calendar, Clock, User, MessageSquare, Phone, Mail, FileText, CheckCircle, AlertCircle } from 'lucide-react';

const ActivityPage = () => {
  const [filterType, setFilterType] = useState('all');

  const activities = [
    {
      id: 1,
      type: 'call',
      title: 'Call with John Smith',
      description: 'Discussed project requirements and timeline',
      client: 'TechCorp Inc.',
      time: '2 hours ago',
      status: 'completed',
      priority: 'high'
    },
    {
      id: 2,
      type: 'email',
      title: 'Proposal sent to Sarah Johnson',
      description: 'Sent detailed proposal for cloud migration project',
      client: 'DataFlow Ltd.',
      time: '4 hours ago',
      status: 'completed',
      priority: 'medium'
    },
    {
      id: 3,
      type: 'meeting',
      title: 'Team meeting scheduled',
      description: 'Weekly sync meeting with development team',
      client: 'Internal',
      time: 'Tomorrow 10:00 AM',
      status: 'scheduled',
      priority: 'high'
    },
    {
      id: 4,
      type: 'note',
      title: 'Client feedback recorded',
      description: 'Noted client preferences for UI design',
      client: 'StartupXYZ',
      time: '1 day ago',
      status: 'completed',
      priority: 'low'
    },
    {
      id: 5,
      type: 'call',
      title: 'Follow-up call needed',
      description: 'Need to follow up on pending quote',
      client: 'Global Solutions',
      time: 'Pending',
      status: 'pending',
      priority: 'high'
    },
  ];

  const getActivityIcon = (type) => {
    switch (type) {
      case 'call': return Phone;
      case 'email': return Mail;
      case 'meeting': return Calendar;
      case 'note': return FileText;
      default: return MessageSquare;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'scheduled': return 'text-blue-600 bg-blue-100';
      case 'pending': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-yellow-500';
      case 'low': return 'border-l-green-500';
      default: return 'border-l-gray-500';
    }
  };

  const filteredActivities = activities.filter(activity => {
    return filterType === 'all' || activity.type === filterType;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Activity Feed</h1>
          <p className="text-gray-600">Track all your interactions and tasks</p>
        </div>
        <div className="flex gap-2">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Activities</option>
            <option value="call">Calls</option>
            <option value="email">Emails</option>
            <option value="meeting">Meetings</option>
            <option value="note">Notes</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {filteredActivities.map((activity) => {
          const IconComponent = getActivityIcon(activity.type);
          return (
            <div
              key={activity.id}
              className={`bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-sm border border-gray-200/50 hover:shadow-lg transition-all duration-300 border-l-4 ${getPriorityColor(activity.priority)}`}
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-xl ${getStatusColor(activity.status)}`}>
                  <IconComponent className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{activity.title}</h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span>{activity.time}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-3">{activity.description}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">{activity.client}</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      {activity.status === 'completed' && (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      )}
                      {activity.status === 'pending' && (
                        <AlertCircle className="w-4 h-4 text-orange-600" />
                      )}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(activity.status)}`}>
                        {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredActivities.length === 0 && (
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-8 text-center shadow-sm border border-gray-200/50">
          <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No activities found</h3>
          <p className="text-gray-600">Try adjusting your filter or create a new activity.</p>
        </div>
      )}
    </div>
  );
};

export default ActivityPage;