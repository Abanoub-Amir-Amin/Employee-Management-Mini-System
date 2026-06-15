using System.ComponentModel.DataAnnotations;

namespace EMS.Application.DTOs.Department;

public class DepartmentRequest
{
    [Required]
    [StringLength(100, MinimumLength = 2)]
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
}
