import React, { useState } from 'react';
import { formatDate } from '../utils/dateFormatter';
import { TicketStatus } from '../Models/Ticket';
const PRIORITY_CLASS_MAP = {
  high: 'priority-high',
  medium: 'priority-medium',
  low: 'priority-low',
};

export function TicketRow({
  ticket,
  statusList = [],
  closedStatus = TicketStatus.closed,
  onUpdateStatus,
  onDelete,
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!ticket) return null;

  const normalizedPriority = (ticket.priority || '').trim().toLowerCase();
  const priorityClass = PRIORITY_CLASS_MAP[normalizedPriority] || 'priority-default';
  const createdDate = ticket.openDate;
  const isClosed = ticket.status === closedStatus;

  const handleConfirm = () => {
    onDelete?.(ticket.id);
    setConfirmDelete(false);
  };

  return (
    <tr>
      <td>#{ticket.id}</td>
      <td className="font-bold">{ticket.title}</td>
      <td className="description-cell">{ticket.description}</td>
      <td>
        <span className={`badge ${priorityClass}`}>
          {ticket.priority || 'רגיל'}
        </span>
      </td>
      <td>
        <select
          aria-label={`סטטוס קריאה ${ticket.id}`}
          value={ticket.status}
          onChange={(e) => onUpdateStatus?.(ticket.id, e.target.value)}
          className={`status-select status-${ticket.status}`}
        >
          {statusList.map((statusOption) => (
            <option key={statusOption} value={statusOption}>
              {statusOption}
            </option>
          ))}
        </select>
      </td>
      <td>{createdDate ? formatDate(createdDate) : '-'}</td>
      <td className="actions-cell">
        {!isClosed && (
          <button
            type="button"
            onClick={() => onUpdateStatus?.(ticket.id, closedStatus)}
            className="btn-close-ticket"
            title="סגור קריאה"
          >
            סגור
          </button>
        )}

        {confirmDelete ? (
          <>
            <button
              type="button"
              onClick={handleConfirm}
              className="btn-delete-confirm"
            >
              אישור מחיקה
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="btn-cancel"
            >
              ביטול
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="btn-delete"
            title="מחק קריאה"
          >
            מחק
          </button>
        )}
      </td>
    </tr>
  );
}