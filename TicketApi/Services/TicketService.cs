using Microsoft.EntityFrameworkCore;
using TicketApi.Data;
using TicketApi.Dtos;
using TicketApi.Models;

namespace TicketApi.Services;

public class TicketService : ITicketService
{
    private readonly TicketDbContext _db;

    public TicketService(TicketDbContext db)
    {
        _db = db;
    }

    public async Task<TicketDto> CreateTicketAsync(CreateTicketDto dto)
    {
        var ticket = new Ticket
        {
            Title = dto.Title.Trim(),
            Description = dto.Description.Trim(),
            Priority = dto.Priority,
            Status = TicketStatus.Open,
            OpenDate = DateTime.UtcNow
        };

        _db.Tickets.Add(ticket);
        await _db.SaveChangesAsync();

        return MapToDto(ticket);
    }

   public async Task<TicketDto?> GetByIdAsync(int id)
{
    //  מחפש לפי המפתח הראשי, ככה המסד מביא רק שורה אחת
    var ticket = await _db.Tickets.FindAsync(id);

    if (ticket is null)
        return null;

    return new TicketDto
    {
        Id = ticket.Id,
        Title = ticket.Title,
        Description = ticket.Description,
        Status = ticket.Status,
        Priority = ticket.Priority
    };
}
    public async Task<List<TicketDto>> GetTicketsAsync(string? status, string? priority)
    {
        var query = _db.Tickets.AsNoTracking().AsQueryable();

        if (!string.IsNullOrWhiteSpace(status))
        {
            var normalized = NormalizeStatus(status);
            if (!Enum.TryParse<TicketStatus>(normalized, ignoreCase: true, out var parsedStatus))
            {
                return new List<TicketDto>();
            }

            query = query.Where(t => t.Status == parsedStatus);
        }

        if (!string.IsNullOrWhiteSpace(priority) &&
            Enum.TryParse<TicketPriority>(priority, ignoreCase: true, out var parsedPriority))
        {
            query = query.Where(t => t.Priority == parsedPriority);
        }

        return await query
            .OrderByDescending(t => t.OpenDate)
            .Select(t => MapToDto(t))
            .ToListAsync();
    }

    public async Task<TicketDto?> ChangeStatusAsync(int id, UpdateTicketStatusDto dto)
    {
        var ticket = await _db.Tickets.FindAsync(id);
        if (ticket == null)
        {
            return null;
        }

        ticket.Status = dto.Status;
        await _db.SaveChangesAsync();

        return MapToDto(ticket);
    }

    public async Task<bool> RemoveAsync(int id)
    {
        var ticket = await _db.Tickets.FindAsync(id);
        if (ticket == null)
        {
            return false;
        }

        _db.Tickets.Remove(ticket);
        await _db.SaveChangesAsync();
        return true;
    }

    private static string NormalizeStatus(string rawStatus)
    {
        return rawStatus
            .Trim()
            .Replace("-", "")
            .Replace("_", "")
            .Replace(" ", "");
    }

    private static TicketDto MapToDto(Ticket ticket)
    {
        return new TicketDto
        {
            Id = ticket.Id,
            Title = ticket.Title,
            Description = ticket.Description,
            Priority = ticket.Priority,
            Status = ticket.Status,
            OpenDate = ticket.OpenDate
        };
    }
}