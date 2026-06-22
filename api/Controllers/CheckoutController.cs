using EikTest.DTOs;
using EikTest.Services;
using Microsoft.AspNetCore.Mvc;

namespace EikTest.Controllers;

[ApiController]
[Route("api/checkout")]
public class CheckoutController : ControllerBase
{
    private readonly ICheckoutService _service;

    public CheckoutController(ICheckoutService service)
    {
        _service = service;
    }

    [HttpPost]
    public async Task<IActionResult> Checkout([FromBody] CheckoutRequest request)
    {
        if (request.Items is null || request.Items.Count == 0)
            return BadRequest(new { error = "ไม่มีสินค้าในตะกร้า" });

        try
        {
            var result = await _service.CheckoutAsync(request.Items);
            return Ok(result);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { error = ex.Message });
        }
        catch (KeyNotFoundException ex)
        {
            return BadRequest(new { error = ex.Message });
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }
}
