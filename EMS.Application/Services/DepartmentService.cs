using AutoMapper;
using EMS.Application.Common;
using EMS.Application.DTOs.Department;
using EMS.Application.Interfaces.Repository;
using EMS.Application.Interfaces.Service;
using EMS.Domain.Entities;

namespace EMS.Application.Services;

public class DepartmentService(IDepartmentRepository departmentRepository, IMapper mapper)
    : IDepartmentService
{
    private readonly IDepartmentRepository _departmentRepository = departmentRepository;
    private readonly IMapper _mapper = mapper;

    public async Task<Result<DepartmentResponse>> AddDepartmentAsync(DepartmentRequest request)
    {
        if (request is null)
            return Result<DepartmentResponse>.Failure(400, "Department request cannot be null.");
        var department = _mapper.Map<Department>(request);
        var addedDepartment = await _departmentRepository.AddAsync(department);
        await _departmentRepository.SaveChangesAsync();
        var response = _mapper.Map<DepartmentResponse>(addedDepartment);
        return Result<DepartmentResponse>.Success(201, response);
    }

    public async Task<Result<DepartmentResponse>> GetDepartmentByIdAsync(int id)
    {
        var department = await _departmentRepository.GetByIdAsync(id);
        if (department is null)
            return Result<DepartmentResponse>.Failure(404, "Department not found.");
        var response = _mapper.Map<DepartmentResponse>(department);
        return Result<DepartmentResponse>.Success(200, response);
    }

    public async Task<Result<IEnumerable<DepartmentResponse>>> GetAllDepartments()
    {
        var departments = await _departmentRepository.GetAllAsync();
        if (departments is null || !departments.Any())
            return Result<IEnumerable<DepartmentResponse>>.Failure(404, "No departments found.");
        var response = _mapper.Map<IEnumerable<DepartmentResponse>>(departments);
        return Result<IEnumerable<DepartmentResponse>>.Success(200, response);
    }

    public async Task<Result<DepartmentResponse>> UpdateDepartmentAsync(
        int id,
        DepartmentRequest request
    )
    {
        var existingDepartment = await _departmentRepository.GetByIdAsync(id);
        if (existingDepartment is null)
            return Result<DepartmentResponse>.Failure(404, "Department not found.");
        if (request is null)
            return Result<DepartmentResponse>.Failure(400, "Department request cannot be null.");
        _mapper.Map(request, existingDepartment);
        _departmentRepository.Update(existingDepartment);
        await _departmentRepository.SaveChangesAsync();
        var response = _mapper.Map<DepartmentResponse>(existingDepartment);
        return Result<DepartmentResponse>.Success(200, response);
    }

    public async Task<Result<string>> DeleteDepartmentAsync(int id)
    {
        var existingDepartment = await _departmentRepository.GetByIdAsync(id);
        if (existingDepartment is null)
            return Result<string>.Failure(404, "Department not found.");
        _departmentRepository.DeleteAsync(id);
        await _departmentRepository.SaveChangesAsync();
        return Result<string>.Success(200, "Department deleted successfully.");
    }
}
