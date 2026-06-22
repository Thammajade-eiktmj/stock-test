using Dapper;
using EikTest.Data;
using EikTest.Models;

namespace EikTest.Services;

public class ProductService : IProductService
{
    private readonly IDbConnectionFactory _dbFactory;

    public ProductService(IDbConnectionFactory dbFactory)
    {
        _dbFactory = dbFactory;
    }

    public async Task<IEnumerable<Product>> GetAllAsync()
    {
        using var connection = _dbFactory.CreateConnection();
        const string sql = @"
            SELECT
                p.id         AS Id,
                p.code       AS Code,
                p.name       AS Name,
                p.price::float AS Price,
                COALESCE(s.quantity, 0) AS Quantity
            FROM products p
            LEFT JOIN stock s ON s.product_id = p.id
            ORDER BY p.id";
        return await connection.QueryAsync<Product>(sql);
    }
}
