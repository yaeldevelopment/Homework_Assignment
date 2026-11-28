using Microsoft.AspNetCore.Mvc;
using TicketApi.Dtos;
using TicketApi.Services;

namespace TicketApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TicketsController : ControllerBase
{
    private readonly ITicketService _ticketService;

    public TicketsController(ITicketService ticketService)
    {
        _ticketService = ticketService;
    }

    [HttpPost]
    [ProducesResponseType(typeof(TicketDto), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<TicketDto>> Create([FromBody] CreateTicketDto request)
    {
        if (string.IsNullOrWhiteSpace(request.Title))
            ModelState.AddModelError(nameof(request.Title), "יש להזין כותרת לקריאה.");
        if (string.IsNullOrWhiteSpace(request.Description))
            ModelState.AddModelError(nameof(request.Description), "יש להזין תיאור לקריאה.");
        if (!ModelState.IsValid)
            return ValidationProblem(ModelState);

        var ticket = await _ticketService.CreateTicketAsync(request);
        return CreatedAtAction(nameof(GetById), new { id = ticket.Id }, ticket);
    }

    [HttpGet]
    [ProducesResponseType(typeof(List<TicketDto>), StatusCodes.Status200OK)]
    //מביא את כל המשימות ואם נשלח סטטוס או רמת דחיפות יוסיף לסינון
    public async Task<ActionResult<List<TicketDto>>> GetAll([FromQuery] string? status, [FromQuery] string? priority)
    {
        var result = await _ticketService.GetTicketsAsync(status, priority);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(TicketDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<TicketDto>> GetById(int id)
    {
       
        var ticket = await _ticketService.GetByIdAsync(id);
        return ticket is null ? NotFound() : Ok(ticket);
    }

    [HttpPatch("{id:int}/status")]
    [ProducesResponseType(typeof(TicketDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    //עדכון סטטוס קריאה קיימת אם לקים
    public async Task<ActionResult<TicketDto>> UpdateStatus(int id, [FromBody] UpdateTicketStatusDto body)
    {
        var updated = await _ticketService.ChangeStatusAsync(id, body);
        return updated is null ? NotFound() : Ok(updated);
    }

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete(int id)
    {
        var isDeleted = await _ticketService.RemoveAsync(id);
        //פה אני מחזירה אם לא נמצה סטטוס 404 אחרת אני מחזירה הצלחה 204 ללא תוכן
        return isDeleted ? NoContent() : NotFound();
    }
}