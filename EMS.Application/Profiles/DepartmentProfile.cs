using AutoMapper;
using EMS.Application.DTOs.Department;
using EMS.Domain.Entities;

namespace EMS.Application.Profiles;

public class DepartmentProfile : Profile
{
    public DepartmentProfile()
    {
        CreateMap<DepartmentRequest, Department>();
        CreateMap<Department, DepartmentResponse>();
    }
}
