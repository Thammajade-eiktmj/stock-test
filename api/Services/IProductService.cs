using EikTest.Models;

namespace EikTest.Services;

public interface IProductService
{
    Task<IEnumerable<Product>> GetAllAsync();
}
