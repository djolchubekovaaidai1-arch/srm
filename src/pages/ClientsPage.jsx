import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { X } from 'lucide-react';
import StatsCards from '../components/StatsCards';
import Filters from '../components/Filters';
import ClientsTable from '../components/ClientsTable';

const API_BASE = 'http://77.95.206.95:8080/api';

const ClientsPage = ({
  clients,
  loading,
  stats,
  filters,
  onFilterChange,
  onEdit,
  onDelete
}) => {

  return (
    <div className="space-y-6">
      <StatsCards stats={stats} />
      <Filters filters={filters} onFilterChange={onFilterChange} />
      <ClientsTable
        clients={clients}
        loading={loading}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>
  );
};

export default ClientsPage;