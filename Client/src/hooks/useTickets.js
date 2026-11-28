import { useState, useEffect, useCallback } from 'react';
import { ticketService } from '../Services/ticketService';
import { TicketStatus } from '../Models/Ticket';
export function useTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [actionError, setActionError] = useState('');

  const loadTickets = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    setActionError('');

    try {
      const data = await ticketService.getAllTickets();
      setTickets(Array.isArray(data) ? data : []);
    } catch (e) {
      setLoadError(e?.message || 'שגיאה בטעינת הקריאות');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTickets();
  }, [loadTickets]);

  const createTicket = async ({ title, description, priority }) => {
    setActionError('');
    const created = await ticketService.createTicket({
      title,
      description,
      priority,
      status: TicketStatus.OPEN,
    });

    const newTicket = {
      ...created,
      status: created.status || TicketStatus.OPEN,
      OpenDate: created.OpenDate || created.createdAt || new Date().toISOString(),
    };

    setTickets((prev) => [newTicket, ...prev]);
  };

  const updateStatus = async (id, nextStatus) => {
    if (!nextStatus || nextStatus === 'הכל') return;

    setActionError('');
    try {
      await ticketService.updateTicketStatus(id, nextStatus);
      setTickets((prev) =>
        prev.map((ticket) =>
          ticket.id === id ? { ...ticket, status: nextStatus } : ticket
        )
      );
    } catch (e) {
      setActionError(e?.message || 'עדכון הסטטוס נכשל');
    }
  };

  const removeTicket = async (id) => {
    setActionError('');
    try {
      await ticketService.deleteTicket(id);
      setTickets((prev) => prev.filter((ticket) => ticket.id !== id));
    } catch (e) {
      setActionError(e?.message || 'מחיקת הקריאה נכשלה');
    }
  };

  return {
    tickets,
    loading,
    loadError,
    actionError,
    reloadTickets: loadTickets,
    createTicket,
    updateStatus,
    removeTicket,
  };
}