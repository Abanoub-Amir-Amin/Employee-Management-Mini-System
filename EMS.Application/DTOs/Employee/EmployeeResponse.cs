namespace EMS.Application.DTOs.Employee;

public class EmployeeResponse
{
    public int Id { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string PhoneNumber { get; set; } = string.Empty;
    public string JobTitle { get; set; } = string.Empty;
    public DateOnly? HireDate { get; set; }
    public bool IsActive { get; set; }
    public int DepartmentId { get; set; }
}
