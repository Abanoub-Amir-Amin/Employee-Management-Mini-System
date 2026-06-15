using EMS.Application.Common;
using EMS.Application.DTOs.Employee;

namespace EMS.Application.Interfaces.Service;

public interface IEmployeeService
{
    Task<Result<EmployeeResponse>> AddEmployeeAsync(EmployeeRequest request);
    Task<Result<EmployeeResponse>> GetEmployeeByIdAsync(int id);
    Task<Result<IEnumerable<EmployeeResponse>>> GetAllEmployeesAsync();
    Task<Result<IEnumerable<EmployeeResponse>>> GetEmployeesByDepartmentIdAsync(int departmentId);
    Task<Result<EmployeeResponse>> UpdateEmployeeAsync(int id, EmployeeRequest request);
    Task<Result<string>> DeleteEmployeeAsync(int id);
}
