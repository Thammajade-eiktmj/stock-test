using Dapper;
using EikTest.Data;
using EikTest.DTOs;

namespace EikTest.Services;

file class StockProduct
{
    public int Quantity { get; set; }
    public string Name { get; set; } = string.Empty;
    public double Price { get; set; }
    public string Code { get; set; } = string.Empty;
}

public class CheckoutService : ICheckoutService
{
    private readonly IDbConnectionFactory _dbFactory;

    public CheckoutService(IDbConnectionFactory dbFactory)
    {
        _dbFactory = dbFactory;
    }

    public async Task<CheckoutResponse> CheckoutAsync(List<CheckoutItemDto> items)
    {
        if (items.Count == 0)
            throw new ArgumentException("ไม่มีสินค้าในตะกร้า");

        using var connection = _dbFactory.CreateConnection();
        connection.Open();
        using var transaction = connection.BeginTransaction();

        try
        {
            double total = 0;
            var orderItems = new List<OrderItemDto>();

            foreach (var item in items)
            {
                if (item.ProductId <= 0 || item.Quantity < 1)
                    throw new ArgumentException("ข้อมูลสินค้าไม่ถูกต้อง");

                var product = await connection.QueryFirstOrDefaultAsync<StockProduct>(
                    @"SELECT s.quantity AS Quantity, p.name AS Name, p.price::float AS Price, p.code AS Code
                      FROM stock s
                      JOIN products p ON p.id = s.product_id
                      WHERE s.product_id = @ProductId
                      FOR UPDATE",
                    new { item.ProductId },
                    transaction);

                if (product is null)
                    throw new KeyNotFoundException($"ไม่พบสินค้า ID: {item.ProductId}");

                if (product.Quantity < item.Quantity)
                    throw new InvalidOperationException(
                        $"สินค้า \"{product.Name}\" มีในสต้อกไม่เพียงพอ (คงเหลือ {product.Quantity} ชิ้น)");

                await connection.ExecuteAsync(
                    "UPDATE stock SET quantity = quantity - @Qty, updated_at = NOW() WHERE product_id = @ProductId",
                    new { Qty = item.Quantity, item.ProductId },
                    transaction);

                var subtotal = product.Price * item.Quantity;
                total += subtotal;
                orderItems.Add(new OrderItemDto
                {
                    ProductId = item.ProductId,
                    Code = product.Code,
                    Name = product.Name,
                    Price = product.Price,
                    Quantity = item.Quantity,
                    Subtotal = subtotal,
                });
            }

            transaction.Commit();

            return new CheckoutResponse
            {
                Success = true,
                Message = "ชำระเงินสำเร็จ",
                Total = total,
                Items = orderItems,
            };
        }
        catch
        {
            transaction.Rollback();
            throw;
        }
    }
}
