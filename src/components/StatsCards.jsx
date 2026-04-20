import { Users, CreditCard, Clock, CheckCircle } from 'lucide-react';

const StatsCards = ({ stats }) => {
  const cards = [
    {
      icon: Users,  
      title: 'All Customers',
      value: stats.customers || 0,
      color: 'text-blue-600',
      bgGradient: 'from-blue-500 to-blue-600',
      cardGradient: 'from-blue-50 via-white to-blue-50',
      shadowColor: 'shadow-blue-100',
    },
    {
      icon: CreditCard,
      title: 'Number of Transactions',
      value: stats.transactions || 0,
      color: 'text-emerald-600',
      bgGradient: 'from-emerald-500 to-emerald-600',
      cardGradient: 'from-emerald-50 via-white to-emerald-50',
      shadowColor: 'shadow-emerald-100',
    },
    {
      icon: Clock,
      title: 'Current/Ongoing',
      value: stats.ongoing || 0,
      color: 'text-amber-600',
      bgGradient: 'from-amber-500 to-amber-600',
      cardGradient: 'from-amber-50 via-white to-amber-50',
      shadowColor: 'shadow-amber-100',
    },
    {
      icon: CheckCircle,
      title: 'Post Sales',
      value: stats.completed || 0,
      color: 'text-purple-600',
      bgGradient: 'from-purple-500 to-purple-600',
      cardGradient: 'from-purple-50 via-white to-purple-50',
      shadowColor: 'shadow-purple-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`bg-gradient-to-br ${card.cardGradient} rounded-2xl p-6 lg:p-7 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out border border-white/50 backdrop-blur-sm ${card.shadowColor} hover:shadow-2xl relative overflow-hidden group`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-700 mb-1 tracking-wide">{card.title}</p>
                <p className="text-3xl lg:text-4xl font-bold text-gray-900 leading-none">{card.value}</p>
              </div>
              <div className={`p-3 lg:p-4 rounded-2xl bg-gradient-to-br ${card.iconBg} shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                <card.icon className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
              <div className={`h-1.5 rounded-full bg-gradient-to-r ${card.bgGradient} transition-all duration-500 group-hover:w-full`} style={{width: '75%'}}></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;