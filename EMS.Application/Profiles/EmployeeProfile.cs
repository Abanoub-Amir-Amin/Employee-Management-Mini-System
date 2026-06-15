using AutoMapper;
using EMS.Application.DTOs.Employee;
using EMS.Domain.Entities;

namespace EMS.Application.Profiles;

public class EmployeeProfile : Profile
{
    public EmployeeProfile()
    {
        CreateMap<EmployeeRequest, Employee>();
        CreateMap<Employee, EmployeeResponse>();
    }
}
