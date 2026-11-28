import React, { useState, useMemo } from 'react';
import { TicketStatus } from '../Models/Ticket';
import { useTickets } from '../hooks/useTickets';
import { CreateTicketForm } from './CreateTicketForm';
import { TicketFilters } from './TicketFilters';
import { TicketTable } from './TicketTable';

const allStatuses = Object.values(TicketStatus).filter(
  (status) => typeof status === 'string',
);


export const TicketDashboard = () => {
  const {
    tickets,
    loading,
    loadError,
    actionError,
    reloadTickets,
    createTicket,
    updateStatus,
    removeTicket,
  } = useTickets();

  const [statusFilter, setStatusFilter] = useState('הכל');
  const [searchText, setSearchText] = useState('');

  const filteredTickets = useMemo(() => {
    const term = searchText.trim().toLowerCase();
//console.log(term)
    return tickets.filter((ticket) => {
      const matchesStatus = statusFilter === 'הכל' || ticket.status.toLowerCase() === statusFilter.toLowerCase();
      if (!matchesStatus) return false;
      if (!term) return true;
      // console.log("jjjj")
      const title = (ticket.title || '').toLowerCase();
      const desc = (ticket.description || '').toLowerCase();
      return title.includes(term) || desc.includes(term);
    });
  }, [tickets, statusFilter, searchText]);

  return (
    
    <div className="dashboard-container" dir="rtl">
      <header className="dashboard-header">
        <h1>מערכת ניהול קריאות שירות</h1>
      </header>

      <CreateTicketForm onCreate={createTicket} />

      <TicketFilters
        query={searchText}
        onQueryChange={setSearchText}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        statusList={allStatuses}
      />

      {actionError && <div className="error-banner" role="alert">{actionError}</div>}

      <TicketTable
        tickets={filteredTickets}
        loading={loading}
        loadError={loadError}
        onRetry={reloadTickets}
        statusList={allStatuses}
        closedStatus={TicketStatus.CLOSED}
        onUpdateStatus={updateStatus}
        onDelete={removeTicket}
      />
    </div>
  );
};

export default TicketDashboard;