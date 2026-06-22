using EikTest.Data;
using EikTest.Services;
using Moq;

namespace EikTest.Tests.Services;

/// <summary>
/// Unit tests for ProductService.
/// DB-dependent behaviour is covered by integration tests (requires PostgreSQL).
/// </summary>
public class ProductServiceTests
{
    [Fact]
    public void Constructor_DoesNotOpenConnection()
    {
        var mockFactory = new Mock<IDbConnectionFactory>();

        _ = new ProductService(mockFactory.Object);

        mockFactory.Verify(f => f.CreateConnection(), Times.Never);
    }
}
