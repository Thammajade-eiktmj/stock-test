using EikTest.DTOs;

namespace EikTest.Services;

public interface ICheckoutService
{
    Task<CheckoutResponse> CheckoutAsync(List<CheckoutItemDto> items);
}
