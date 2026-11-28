import React from 'react';
import { TicketRow } from './TicketRow';

const TABLE_HEADERS = [
  'מזהה',
  'כותרת',
  'תיאור',
  'דחיפות',
  'סטטוס',
  'תאריך פתיחה',
  'פעולות',
];

function TableFallbackState({ children }) {
  return <section className="tickets-list-section">{children}</section>;
}

export const TicketTable = ({
  tickets,
  loading,
  loadError,
  onRetry,
  statusList,
  closedStatus,
  onUpdateStatus,
  onDelete,
}) => {
  if (loading) {
    return (
      <TableFallbackState>
        <div className="loading-state" role="status" aria-live="polite" aria-busy="true">
          <div className="spinner" aria-hidden="true" />
          <p>טוען קריאות...</p>
        </div>
      </TableFallbackState>
    );
  }

  if (loadError) {
    return (
      <TableFallbackState>
        <div className="error-state" role="alert">
          <p>{loadError}</p>
          <button type="button" onClick={onRetry} className="btn-retry">
            נסה שוב
          </button>
        </div>
      </TableFallbackState>
    );
  }


  const rows = Array.isArray(tickets) ? tickets : [];

  if (rows.length === 0) {
    return (
      <TableFallbackState>
        <div className="empty-state">
          <p>אין קריאות להצגה.</p>
        </div>
      </TableFallbackState>
    );
  }

  return (
    <section className="tickets-list-section">
      <div className="table-responsive">
        <table className="tickets-table">
          <thead>
            <tr>
              {TABLE_HEADERS.map((label) => (
                <th key={label}>{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((ticket) => (
              <TicketRow
                key={ticket.id}
                ticket={ticket}
                statusList={statusList}
                closedStatus={closedStatus}
                onUpdateStatus={onUpdateStatus}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};