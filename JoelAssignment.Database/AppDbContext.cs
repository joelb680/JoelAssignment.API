using JoelAssignment.Database.Entities;
using Microsoft.EntityFrameworkCore;

namespace JoelAssignment.Database
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<Person> Persons { get; set; }
        public DbSet<MapDrawing> MapDrawings { get; set; }
    }
}