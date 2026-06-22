namespace EikTest.DTOs;

public class CheckoutRequest
{
    public List<CheckoutItemDto>? Items { get; set; }
}

public class CheckoutItemDto
{
    public int ProductId { get; set; }
    public int Quantity { get; set; }
}
