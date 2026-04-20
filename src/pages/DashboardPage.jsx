import { BarChart3, TrendingUp, Users, DollarSign } from 'lucide-react';

const DashboardPage = () => {
  const stats = [
    { icon: BarChart3, title: 'Total Revenue', value: '$45,231', change: '+20.1%', positive: true },
    { icon: Users, title: 'Active Users', value: '2,350', change: '+15.3%', positive: true },
    { icon: TrendingUp, title: 'Conversion Rate', value: '12.5%', change: '-2.4%', positive: false },
    { icon: DollarSign, title: 'Avg. Order Value', value: '$89.50', change: '+8.2%', positive: true },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-sm border border-gray-200/50 hover:shadow-lg transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <p className={`text-sm mt-1 ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change} from last month
                </p>
              </div>
              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-sm border border-gray-200/50">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Revenue Overview</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart placeholder - Revenue trends
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-sm border border-gray-200/50">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { action: 'New client registered', time: '2 minutes ago' },
              { action: 'Order #1234 completed', time: '15 minutes ago' },
              { action: 'Payment received', time: '1 hour ago' },
              { action: 'New deal created', time: '2 hours ago' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;