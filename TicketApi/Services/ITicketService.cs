using TicketApi.Dtos;

namespace TicketApi.Services;

public interface ITicketService
{
    Task<TicketDto> CreateTicketAsync(CreateTicketDto dto);
    Task<List<TicketDto>> GetTicketsAsync(string? status, string? priority);
    Task<TicketDto?> ChangeStatusAsync(int id, UpdateTicketStatusDto dto);
    Task<bool> RemoveAsync(int id);
    Task<TicketDto?> GetByIdAsync(int id);
}