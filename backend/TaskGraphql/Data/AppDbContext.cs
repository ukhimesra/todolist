using Microsoft.EntityFrameworkCore;
using TaskGraphql.Models;

namespace TaskGraphql.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
        public DbSet<TaskItem> Tasks => Set<TaskItem>();
    }
}