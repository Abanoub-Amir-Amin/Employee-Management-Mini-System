using System.Linq.Expressions;
using EMS.Application.Interfaces.Repository;
using Microsoft.EntityFrameworkCore;

namespace EMS.Infrastructure.Repositories;

public class GenericRepository<T>(ApplicationDbContext applicationDbContext) : IGenericRepository<T>
    where T : class
{
    private readonly ApplicationDbContext _context = applicationDbContext;

    public async Task<T> AddAsync(T entity)
    {
        var result = await _context.Set<T>().AddAsync(entity);
        return result.Entity;
    }

    public async Task DeleteAsync(int id)
    {
        var entity = await _context.FindAsync<T>(id);
        if (entity != null)
        {
            _context.Remove(entity);
        }
    }

    public async Task<IEnumerable<T>> GetAllAsync()
    {
        return await _context.Set<T>().ToListAsync();
    }

    public async Task<T?> GetByIdAsync(int id)
    {
        return await _context.FindAsync<T>(id);
    }

    public IQueryable<T?> Where(Expression<Func<T, bool>> predicate)
    {
        return _context.Set<T>().Where(predicate);
    }

    public async Task SaveChangesAsync()
    {
        await _context.SaveChangesAsync();
    }

    public void Update(T entity)
    {
        _context.Update(entity);
    }
}
