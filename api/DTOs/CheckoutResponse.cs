namespace EikTest.DTOs;

public class CheckoutResponse
{
    public bool Success { get; set; }
    public string Message { get; set; } = string.Empty;
    public double Total { get; set; }
    public List<OrderItemDto> Items { get; set; } = [];
}

public class OrderItemDto
{
    public int ProductId { get; set; }
    public string Code { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public double Price { get; set; }
    public int Quantity { get; set; }
    public double Subtotal { get; set; }
}
