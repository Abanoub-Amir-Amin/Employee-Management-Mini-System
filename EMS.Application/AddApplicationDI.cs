using EMS.Application.Interfaces.Service;
using EMS.Application.Services;
using Microsoft.Extensions.DependencyInjection;

namespace EMS.Application;

public static class AddApplicationDI
{
    public static void AddApplicationServices(this IServiceCollection services)
    {
        services.AddAutoMapper(config =>
        {
            config.AddMaps(typeof(AddApplicationDI).Assembly);
        });
        services.AddScoped<IDepartmentService, DepartmentService>();
        services.AddScoped<IEmployeeService, EmployeeService>();
    }
}
