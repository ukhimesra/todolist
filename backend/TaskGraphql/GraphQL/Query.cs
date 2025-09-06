using HotChocolate;
using HotChocolate.Data;
using TaskGraphql.Data;
using TaskGraphql.Models;
using System.Linq;

namespace TaskGraphql.GraphQL
{
    public class Query
    {
        [UseDbContext(typeof(AppDbContext))]
        [UseProjection]
        [UseFiltering]
        [UseSorting]
        public IQueryable<TaskItem> GetAllTasks([ScopedService] AppDbContext context)
        {
            return context.Tasks;
        }
    }
}