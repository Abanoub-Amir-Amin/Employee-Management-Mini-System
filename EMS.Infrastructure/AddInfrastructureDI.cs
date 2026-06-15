using EMS.Application.Interfaces.Repository;
using EMS.Infrastructure.Repositories;
using Microsoft.Extensions.DependencyInjection;

namespace EMS.Infrastructure;

public static class AddInfrastructureDI
{
    public static void AddInfrastructureServices(this IServiceCollection services)
    {
        services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));
        services.AddScoped<IDepartmentRepository, DepartmentRepository>();
        services.AddScoped<IEmployeeRepository, EmployeeRepository>();
    }
}
