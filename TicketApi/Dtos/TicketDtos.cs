using System.ComponentModel.DataAnnotations;
using TicketApi.Models;

namespace TicketApi.Dtos;

public class CreateTicketDto
{
    [Required(ErrorMessage = "יש להזין כותרת לקריאה.")]
    [StringLength(20, MinimumLength = 1, ErrorMessage = "כותרת הקריאה חייבת להכיל בין תו אחד ל-20 תווים.")]
    public string Title { get; set; }

    [Required(ErrorMessage = "יש להזין תיאור לקריאה.")]
    [MaxLength(200, ErrorMessage = "תיאור הבעיה יכול להכיל עד 200 תווים.")]
    public string Description { get; set; }

    [EnumDataType(typeof(TicketPriority), ErrorMessage = "יש לבחור רמת דחיפות תקינה: נמוכה, בינונית או גבוהה.")]
    public TicketPriority Priority { get; set; } = TicketPriority.Medium;
}

public class UpdateTicketStatusDto
{
    [EnumDataType(typeof(TicketStatus), ErrorMessage = "יש לבחור סטטוס תקין מתוך האפשרויות המוצגות.")]
    public TicketStatus Status { get; set; }
}

public class TicketDto
{
    public int Id { get; set; }
    public string Title { get; set; }
    public string Description { get; set; }
    public TicketStatus Status { get; set; }
    public TicketPriority Priority { get; set; }
    public DateTime OpenDate { get; set; }
}