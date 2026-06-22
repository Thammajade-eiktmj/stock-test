using EikTest.Controllers;
using EikTest.DTOs;
using EikTest.Services;
using Microsoft.AspNetCore.Mvc;
using Moq;

namespace EikTest.Tests.Controllers;

public class CheckoutControllerTests
{
    private readonly Mock<ICheckoutService> _mockService = new();

    [Fact]
    public async Task Checkout_ReturnsBadRequest_WhenItemsIsNull()
    {
        var controller = new CheckoutController(_mockService.Object);
        var result = await controller.Checkout(new CheckoutRequest { Items = null });

        var bad = Assert.IsType<BadRequestObjectResult>(result);
        Assert.NotNull(bad.Value);
    }

    [Fact]
    public async Task Checkout_ReturnsBadRequest_WhenItemsIsEmpty()
    {
        var controller = new CheckoutController(_mockService.Object);
        var result = await controller.Checkout(new CheckoutRequest { Items = [] });

        Assert.IsType<BadRequestObjectResult>(result);
        _mockService.Verify(s => s.CheckoutAsync(It.IsAny<List<CheckoutItemDto>>()), Times.Never);
    }

    [Fact]
    public async Task Checkout_ReturnsOk_OnSuccess()
    {
        var items = new List<CheckoutItemDto> { new() { ProductId = 1, Quantity = 2 } };
        var response = new CheckoutResponse
        {
            Success = true,
            Message = "ชำระเงินสำเร็จ",
            Total = 50,
            Items = [new() { ProductId = 1, Code = "P001", Name = "กาแฟดำ", Price = 25, Quantity = 2, Subtotal = 50 }],
        };
        _mockService.Setup(s => s.CheckoutAsync(items)).ReturnsAsync(response);

        var controller = new CheckoutController(_mockService.Object);
        var result = await controller.Checkout(new CheckoutRequest { Items = items });

        var ok = Assert.IsType<OkObjectResult>(result);
        Assert.Equal(response, ok.Value);
    }

    [Fact]
    public async Task Checkout_ReturnsBadRequest_WhenStockInsufficient()
    {
        var items = new List<CheckoutItemDto> { new() { ProductId = 1, Quantity = 999 } };
        _mockService.Setup(s => s.CheckoutAsync(items))
            .ThrowsAsync(new InvalidOperationException("สินค้า \"กาแฟดำ\" มีในสต้อกไม่เพียงพอ (คงเหลือ 5 ชิ้น)"));

        var controller = new CheckoutController(_mockService.Object);
        var result = await controller.Checkout(new CheckoutRequest { Items = items });

        var bad = Assert.IsType<BadRequestObjectResult>(result);
        Assert.NotNull(bad.Value);
    }

    [Fact]
    public async Task Checkout_ReturnsBadRequest_WhenProductNotFound()
    {
        var items = new List<CheckoutItemDto> { new() { ProductId = 999, Quantity = 1 } };
        _mockService.Setup(s => s.CheckoutAsync(items))
            .ThrowsAsync(new KeyNotFoundException("ไม่พบสินค้า ID: 999"));

        var controller = new CheckoutController(_mockService.Object);
        var result = await controller.Checkout(new CheckoutRequest { Items = items });

        Assert.IsType<BadRequestObjectResult>(result);
    }
}
