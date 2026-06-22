using EikTest.Data;
using EikTest.DTOs;
using EikTest.Services;
using Moq;
using System.Data;

namespace EikTest.Tests.Services;

/// <summary>
/// Unit tests for CheckoutService validation logic (no DB required).
/// Full checkout flow (stock deduction, transaction) is covered by integration tests.
/// </summary>
public class CheckoutServiceTests
{
    private readonly Mock<IDbConnectionFactory> _mockFactory = new();

    private CheckoutService CreateService() => new(_mockFactory.Object);

    private void SetupMockConnection()
    {
        var mockTx = new Mock<IDbTransaction>();
        var mockConn = new Mock<IDbConnection>();
        mockConn.Setup(c => c.BeginTransaction()).Returns(mockTx.Object);
        mockConn.Setup(c => c.BeginTransaction(It.IsAny<IsolationLevel>())).Returns(mockTx.Object);
        _mockFactory.Setup(f => f.CreateConnection()).Returns(mockConn.Object);
    }

    [Fact]
    public async Task CheckoutAsync_ThrowsArgumentException_WhenItemsIsEmpty()
    {
        var service = CreateService();

        var ex = await Assert.ThrowsAsync<ArgumentException>(
            () => service.CheckoutAsync([]));

        Assert.Contains("ไม่มีสินค้าในตะกร้า", ex.Message);
        _mockFactory.Verify(f => f.CreateConnection(), Times.Never);
    }

    [Theory]
    [InlineData(0, 1)]
    [InlineData(-1, 1)]
    [InlineData(1, 0)]
    [InlineData(1, -5)]
    public async Task CheckoutAsync_ThrowsArgumentException_WhenItemDataIsInvalid(int productId, int quantity)
    {
        SetupMockConnection();
        var service = CreateService();
        var items = new List<CheckoutItemDto> { new() { ProductId = productId, Quantity = quantity } };

        var ex = await Assert.ThrowsAsync<ArgumentException>(
            () => service.CheckoutAsync(items));

        Assert.Contains("ข้อมูลสินค้าไม่ถูกต้อง", ex.Message);
    }
}
