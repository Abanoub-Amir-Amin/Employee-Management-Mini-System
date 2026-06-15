using EMS.Application.Interfaces.Repository;
using EMS.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace EMS.Infrastructure.Repositories;

public class EmployeeRepository : GenericRepository<Employee>, IEmployeeRepository
{
    private readonly ApplicationDbContext _applicationDbContext;

    public EmployeeRepository(ApplicationDbContext applicationDbContext)
        : base(applicationDbContext)
    {
        _applicationDbContext = applicationDbContext;
    }
    public async Task<IEnumerable<Employee>> GetEmployeesByDepartmentIdAsync(int departmentId)
    {
        return await _applicationDbContext
            .Set<Employee>()
            .Where(e => e.DepartmentId == departmentId)
            .ToListAsync();
    }
}
