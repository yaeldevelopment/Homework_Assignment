import React from 'react';

export const TicketFilters = ({
  query,
  onQueryChange,
  statusFilter,
  onStatusFilterChange,
  statusList = [],
}) => {
  const handleStatusClick = (nextStatus) => {
    onStatusFilterChange(nextStatus);
  };

  return (
    <div className="ticket-filters">
      <input
        type="text"
        className="ticket-search"
        placeholder="חיפוש לפי כותרת או תיאור..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />

      <div className="status-buttons">
        <button
          type="button"
          className={statusFilter === 'הכל' ? 'active' : ''}
          onClick={() => handleStatusClick('הכל')}
        >
          הכל
        </button>

        {statusList.map((st) => (
          <button
            key={st}
            type="button"
            className={statusFilter === st ? 'active' : ''}
            onClick={() => handleStatusClick(st)}
          >
            {st}
          </button>
        ))}
      </div>
    </div>
  );
};