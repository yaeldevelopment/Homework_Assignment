export enum TicketPriority { low , medium,high};
export enum TicketStatus {
   open = "Open",
  in_progress = "InProgress",
  closed = "Closed"
}

export interface Ticket {
  id: number;
  title: string;
  description?: string; // לא תמיד חובה בפתיחת קריאה
  priority: TicketPriority;
  status: TicketStatus;
  openDate: Date | string; // מגיע כתאריך והצד לקוח ממיר לצחרוזת
}