using EMS.Application.Common;
using EMS.Application.DTOs.Department;

namespace EMS.Application.Interfaces.Service;

public interface IDepartmentService
{
    Task<Result<DepartmentResponse>> AddDepartmentAsync(DepartmentRequest request);
    Task<Result<DepartmentResponse>> GetDepartmentByIdAsync(int id);
    Task<Result<IEnumerable<DepartmentResponse>>> GetAllDepartments();
    Task<Result<DepartmentResponse>> UpdateDepartmentAsync(int id, DepartmentRequest request);
    Task<Result<string>> DeleteDepartmentAsync(int id);
}
