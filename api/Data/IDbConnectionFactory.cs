using System.Data;

namespace EikTest.Data;

public interface IDbConnectionFactory
{
    IDbConnection CreateConnection();
}
