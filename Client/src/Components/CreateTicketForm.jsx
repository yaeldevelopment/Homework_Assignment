import React, { useState } from 'react';
import { TicketStatus } from '../Models/Ticket';
export const CreateTicketForm = ({ onCreate }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedTitle = title.trim();
    const trimmedDesc = description.trim();

    if (!trimmedTitle || !trimmedDesc) {
      setErrorMsg(
        !trimmedTitle && !trimmedDesc
          ? 'יש להזין כותרת ותיאור לקריאה.'
          : !trimmedTitle
            ? 'יש להזין כותרת לקריאה.'
            : 'יש להזין תיאור לקריאה.'
      );
      return;
    }

    if (trimmedTitle.length > 200) {
      setErrorMsg('כותרת הקריאה יכולה להכיל עד 200 תווים.');
      return;
    }

    if (trimmedDesc.length > 2000) {
      setErrorMsg('תיאור הבעיה יכול להכיל עד 2,000 תווים.');
      return;
    }

    setIsSending(true);
    try {
      //console.log(priority)
      await onCreate({
        title: trimmedTitle,
        description: trimmedDesc,
        priority,
      });
      setTitle('');
      setDescription('');

    } catch (error) {
      setErrorMsg(error?.message || 'שגיאה בפתיחת הקריאה, נסה שוב.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="create-ticket-section">
      <h2>פתיחת קריאה חדשה</h2>

      <form onSubmit={handleSubmit} className="ticket-form">
        {errorMsg && <div className="error-banner" role="alert">{errorMsg}</div>}

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="ticket-title">כותרת הקריאה *</label>
            <input
              id="ticket-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="לדוגמה: תקלה בהתחברות למערכת"
              maxLength={200}
              disabled={isSending}
            />
          </div>

          <div className="form-group">
            <label htmlFor="ticket-priority">רמת דחיפות</label>
            <select
              id="ticket-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              disabled={isSending}
            >
              <option value="Low">נמוכה (Low)</option>
              <option value="Medium">בינונית (Medium)</option>
              <option value="High">גבוהה (High)</option>
            </select>
          </div>
          
   
      
        </div>

        <div className="form-group">
          <label htmlFor="ticket-description">תיאור הבעיה *</label>
          <textarea
            id="ticket-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="פרט את מהות התקלה..."
            rows={3}
            maxLength={2000}
            disabled={isSending}
          />
        </div>

        <button type="submit" className="btn-primary" disabled={isSending}>
          {isSending ? 'שולח...' : 'פתח קריאה'}
        </button>
      </form>
    </section>
  );
};