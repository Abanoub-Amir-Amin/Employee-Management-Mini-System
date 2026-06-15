using EMS.Domain.Entities;

namespace EMS.Application.Interfaces.Repository;

public interface IEmployeeRepository : IGenericRepository<Employee>
{
    Task<IEnumerable<Employee>> GetEmployeesByDepartmentIdAsync(int departmentId);
}
