using EMS.Application.Interfaces.Repository;
using EMS.Domain.Entities;

namespace EMS.Infrastructure.Repositories;

public class DepartmentRepository : GenericRepository<Department>, IDepartmentRepository
{
    public DepartmentRepository(ApplicationDbContext applicationDbContext)
        : base(applicationDbContext) { }
}
