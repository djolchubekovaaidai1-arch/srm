import { useState } from 'react';
import { Plus, Search, Filter, MoreHorizontal, Eye, Edit, Trash2 } from 'lucide-react';

const DealsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 2200);
  };

  const handleNewDeal = () => showToast('New deal action triggered');
  const handleView = (deal) => showToast(`View ${deal.name}`);
  const handleEditDeal = (deal) => showToast(`Edit ${deal.name}`);
  const handleDeleteDeal = (deal) => showToast(`Delete ${deal.name}`);

  const deals = [
    { id: 1, name: 'Enterprise Software License', client: 'TechCorp Inc.', value: '$125,000', status: 'won', stage: 'Closed', probability: '100%' },
    { id: 2, name: 'Cloud Migration Project', client: 'DataFlow Ltd.', value: '$89,500', status: 'in-progress', stage: 'Proposal', probability: '75%' },
    { id: 3, name: 'Mobile App Development', client: 'StartupXYZ', value: '$45,000', status: 'lost', stage: 'Lost', probability: '0%' },
    { id: 4, name: 'Consulting Services', client: 'Global Solutions', value: '$67,800', status: 'in-progress', stage: 'Negotiation', probability: '60%' },
    { id: 5, name: 'System Integration', client: 'Manufacturing Co.', value: '$98,200', status: 'won', stage: 'Closed', probability: '100%' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'won': return 'bg-green-100 text-green-800';
      case 'lost': return 'bg-red-100 text-red-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredDeals = deals.filter(deal => {
    const matchesSearch = deal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         deal.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || deal.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Deals</h1>
          <p className="text-gray-600">Manage your sales pipeline and opportunities</p>
        </div>
        <button
          onClick={handleNewDeal}
          className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Deal</span>
        </button>
      </div>

      <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-sm border border-gray-200/50">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search deals..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="in-progress">In Progress</option>
            <option value="won">Won</option>
            <option value="lost">Lost</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Deal Name</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Client</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Value</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Stage</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Probability</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDeals.map((deal) => (
                <tr key={deal.id} className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="py-4 px-4">
                    <div className="font-medium text-gray-900">{deal.name}</div>
                  </td>
                  <td className="py-4 px-4 text-gray-700">{deal.client}</td>
                  <td className="py-4 px-4 font-semibold text-gray-900">{deal.value}</td>
                  <td className="py-4 px-4 text-gray-700">{deal.stage}</td>
                  <td className="py-4 px-4 text-gray-700">{deal.probability}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(deal.status)}`}>
                      {deal.status.replace('-', ' ').toUpperCase()}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleView(deal)}
                        className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleEditDeal(deal)}
                        className="p-1 text-gray-400 hover:text-green-600 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteDeal(deal)}
                        className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredDeals.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No deals found matching your criteria.
          </div>
        )}
        {toast && (
          <div className="fixed bottom-5 right-5 rounded-2xl bg-slate-900 text-white px-4 py-3 shadow-xl text-sm">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
};

export default DealsPage;