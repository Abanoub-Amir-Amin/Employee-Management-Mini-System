using System.Linq.Expressions;

namespace EMS.Application.Interfaces.Repository;

public interface IGenericRepository<T>
    where T : class
{
    Task<T> GetByIdAsync(int id);
    IQueryable<T?> Where(Expression<Func<T, bool>> predicate);
    Task<IEnumerable<T>> GetAllAsync();
    Task<T> AddAsync(T entity);
    void Update(T entity);
    Task DeleteAsync(int id);
    Task SaveChangesAsync();
}
