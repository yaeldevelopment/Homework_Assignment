import { Ticket, TicketStatus } from '../Models/Ticket.ts';

const API_BASE_URL = 'http://localhost:5153/api/Tickets';
const NETWORK_ERROR_MESSAGE = 'לא ניתן להתחבר לשרת. בדקו את החיבור ונסו שוב.';

function getValidationMessage(field: string, message: unknown) {
  const fieldName = field.split('.').pop()?.toLowerCase();
  const normalizedMessage = String(message ?? '').toLowerCase();

  if (fieldName === 'title') {
    return normalizedMessage.includes('required') || normalizedMessage.includes('להזין')
      ? 'יש להזין כותרת לקריאה.'
      : 'כותרת הקריאה חייבת להכיל בין תו אחד ל-200 תווים.';
  }
  if (fieldName === 'description') {
    return normalizedMessage.includes('required') || normalizedMessage.includes('להזין')
      ? 'יש להזין תיאור לקריאה.'
      : 'תיאור הבעיה יכול להכיל עד 2,000 תווים.';
  }
  if (fieldName === 'priority') {
    return 'יש לבחור רמת דחיפות תקינה: נמוכה, בינונית או גבוהה.';
  }
  if (fieldName === 'status') {
    return 'יש לבחור סטטוס תקין מתוך האפשרויות המוצגות.';
  }

  return 'אחד מפרטי הבקשה אינו תקין. בדקו את הפרטים ונסו שוב.';
}

async function throwApiError(response: Response, fallbackMessage: string): Promise<never> {
  let responseBody: { errors?: Record<string, unknown> } | null = null;
  try {
    responseBody = await response.json();
  } catch {
    // Use the operation-specific message when the server response isn't JSON.
  }

  const errors = responseBody?.errors;
  if (errors && typeof errors === 'object') {
    const messages = Object.entries(errors).flatMap(([field, value]) => {
      const fieldErrors = Array.isArray(value) ? value : [value];
      return fieldErrors.map((message) => getValidationMessage(field, message));
    });

    if (messages.length > 0) {
      throw new Error([...new Set(messages)].join('\n'));
    }
  }

  throw new Error(fallbackMessage);
}

async function readJsonResponse(response: Response, errorMessage: string) {
  try {
    return await response.json();
  } catch {
    throw new Error(errorMessage);
  }
}

async function fetchFromApi(url: string, options?: RequestInit) {
  try {
    return await fetch(url, options);
  } catch {
    throw new Error(NETWORK_ERROR_MESSAGE);
  }
}

export const ticketService = {
  async getAllTickets(status = '', priority = '') {
    const url = new URL(API_BASE_URL);
    if (status) url.searchParams.set('status', status);
    if (priority) url.searchParams.set('priority', priority);

    const response = await fetchFromApi(url.toString());
    if (!response.ok) {
      await throwApiError(response, 'לא ניתן לטעון את הקריאות כרגע. נסו שוב בעוד רגע.');
    }

    return readJsonResponse(response, 'לא ניתן לטעון את הקריאות כרגע. נסו שוב בעוד רגע.');
  },

  async createTicket(ticketData: Ticket) {
    const res = await fetchFromApi(API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ticketData),
    });

    if (!res.ok) {
      await throwApiError(
        res,
        'לא ניתן לפתוח את הקריאה. בדקו את הכותרת ואת תיאור הבעיה ונסו שוב.'
      );
    }

    return readJsonResponse(
      res,
      'הקריאה נשלחה אך לא ניתן לקרוא את אישור השמירה. רעננו את הרשימה ובדקו אם היא נוספה.'
    );
  },

  async updateTicketStatus(id: string, newStatus: TicketStatus) {
    const res = await fetchFromApi(`${API_BASE_URL}/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });

    if (!res.ok) {
      await throwApiError(
        res,
        res.status === 404
          ? 'הקריאה לא נמצאה ולכן לא ניתן לעדכן את הסטטוס.'
          : 'לא ניתן לעדכן את סטטוס הקריאה כרגע. נסו שוב.'
      );
    }

    return null;
  },

  async deleteTicket(id: string) {
    const res = await fetchFromApi(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });

    if (res.status === 404) {
      throw new Error('הקריאה לא נמצאה ולכן לא ניתן למחוק אותה.');
    }
    if (!res.ok) {
      await throwApiError(res, 'לא ניתן למחוק את הקריאה כרגע. נסו שוב.');
    }

    return true;
  },
};