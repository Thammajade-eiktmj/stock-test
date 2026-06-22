using EikTest.Controllers;
using EikTest.Models;
using EikTest.Services;
using Microsoft.AspNetCore.Mvc;
using Moq;

namespace EikTest.Tests.Controllers;

public class ProductsControllerTests
{
    private readonly Mock<IProductService> _mockService = new();

    [Fact]
    public async Task GetAll_ReturnsOk_WithProductList()
    {
        var products = new List<Product>
        {
            new() { Id = 1, Code = "P001", Name = "กาแฟดำ", Price = 25, Quantity = 50 },
            new() { Id = 2, Code = "P002", Name = "น้ำดื่ม",  Price = 15, Quantity = 100 },
        };
        _mockService.Setup(s => s.GetAllAsync()).ReturnsAsync(products);

        var controller = new ProductsController(_mockService.Object);
        var result = await controller.GetAll();

        var ok = Assert.IsType<OkObjectResult>(result);
        Assert.Equal(products, ok.Value);
    }

    [Fact]
    public async Task GetAll_Returns500_WhenServiceThrows()
    {
        _mockService.Setup(s => s.GetAllAsync()).ThrowsAsync(new Exception("DB error"));

        var controller = new ProductsController(_mockService.Object);
        var result = await controller.GetAll();

        var status = Assert.IsType<ObjectResult>(result);
        Assert.Equal(500, status.StatusCode);
    }
}
