using System.Text.Json.Serialization;
using AutoMapper;
using EMS.Application.Common;
using EMS.Application.DTOs.Employee;
using EMS.Application.Interfaces.Repository;
using EMS.Application.Interfaces.Service;
using EMS.Domain.Entities;

namespace EMS.Application.Services;

public class EmployeeService(
    IEmployeeRepository employeeRepository,
    IDepartmentRepository departmentRepository,
    IMapper mapper
) : IEmployeeService
{
    private readonly IEmployeeRepository _employeeRepository = employeeRepository;
    private readonly IDepartmentRepository _departmentRepository = departmentRepository;
    private readonly IMapper _mapper = mapper;

    public async Task<Result<EmployeeResponse>> AddEmployeeAsync(EmployeeRequest request)
    {
        if (request is null)
            return Result<EmployeeResponse>.Failure(400, "Request cannot be null");
        var department = await _departmentRepository.GetByIdAsync(request.DepartmentId);
        if (department is null)
            return Result<EmployeeResponse>.Failure(400, "Invalid DepartmentId");
        var employee = _mapper.Map<Employee>(request);
        var result = await _employeeRepository.AddAsync(employee);
        await _employeeRepository.SaveChangesAsync();
        var response = _mapper.Map<EmployeeResponse>(result);
        return Result<EmployeeResponse>.Success(201, response);
    }

    public async Task<Result<EmployeeResponse>> GetEmployeeByIdAsync(int id)
    {
        var employee = await _employeeRepository.GetByIdAsync(id);
        if (employee is null)
            return Result<EmployeeResponse>.Failure(404, "Employee not found");
        var response = _mapper.Map<EmployeeResponse>(employee);
        return Result<EmployeeResponse>.Success(200, response);
    }

    public async Task<Result<IEnumerable<EmployeeResponse>>> GetAllEmployeesAsync()
    {
        var employees = await _employeeRepository.GetAllAsync();
        if (employees is null || !employees.Any())
            return Result<IEnumerable<EmployeeResponse>>.Failure(404, "No employees found");
        var response = _mapper.Map<IEnumerable<EmployeeResponse>>(employees);
        return Result<IEnumerable<EmployeeResponse>>.Success(200, response);
    }

    public async Task<Result<IEnumerable<EmployeeResponse>>> GetEmployeesByDepartmentIdAsync(
        int departmentId
    )
    {
        var department = await _departmentRepository.GetByIdAsync(departmentId);
        if (department is null)
            return Result<IEnumerable<EmployeeResponse>>.Failure(400, "Invalid DepartmentId");
        var employees = await _employeeRepository.GetEmployeesByDepartmentIdAsync(
            departmentId
        );
        if (employees is null || !employees.Any())
            return Result<IEnumerable<EmployeeResponse>>.Failure(
                404,
                "No employees found for the given DepartmentId"
            );
        var response = _mapper.Map<IEnumerable<EmployeeResponse>>(employees);
        return Result<IEnumerable<EmployeeResponse>>.Success(200, response);
    }

    public async Task<Result<EmployeeResponse>> UpdateEmployeeAsync(int id, EmployeeRequest request)
    {
        if (request is null)
            return Result<EmployeeResponse>.Failure(400, "Request cannot be null");
        var employee = await _employeeRepository.GetByIdAsync(id);
        if (employee is null)
            return Result<EmployeeResponse>.Failure(404, "Employee not found");
        var department = await _departmentRepository.GetByIdAsync(request.DepartmentId);
        if (department is null)
            return Result<EmployeeResponse>.Failure(400, "Invalid DepartmentId");

        _mapper.Map(request, employee);
        _employeeRepository.Update(employee);
        await _employeeRepository.SaveChangesAsync();
        var response = _mapper.Map<EmployeeResponse>(employee);
        return Result<EmployeeResponse>.Success(200, response);
    }

   

    public async Task<Result<string>> DeleteEmployeeAsync(int id)
    {
        var employee = await _employeeRepository.GetByIdAsync(id);
        if (employee is null)
            return Result<string>.Failure(404, "Employee not found");
        await _employeeRepository.DeleteAsync(id);
        await _employeeRepository.SaveChangesAsync();
        return Result<string>.Success(200, "Employee deleted successfully");
    }
}
