namespace TicketApi.Models;
public class Ticket
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;

    public TicketPriority Priority { get; set; } = TicketPriority.Medium;
    public TicketStatus Status { get; set; } = TicketStatus.Open;

   
    public DateTime OpenDate { get; set; } = DateTime.UtcNow;
}

public enum TicketPriority
{
    Low = 1,
    Medium = 2,
    High = 3
}

public enum TicketStatus
{
    Open = 1,
    InProgress = 2,
    Closed = 3
}