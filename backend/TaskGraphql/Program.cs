using Microsoft.EntityFrameworkCore;
using TaskGraphql.Data;
using TaskGraphql.GraphQL;

var builder = WebApplication.CreateBuilder(args);
var connectionString = builder.Configuration.GetConnectionString("Sqlite") ?? "Data Source=./data/tasks.db";
// Add services
// Add CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowVite", policy =>
    {
        policy
            .AllowAnyOrigin() // frontend URL
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});
builder.Services.AddPooledDbContextFactory<AppDbContext>(options => options.UseSqlite(connectionString));
builder.Services.AddGraphQLServer().AddQueryType<Query>().AddMutationType<Mutation>().AddProjections().AddFiltering().AddSorting();
var app = builder.Build();
var dataDir = System.IO.Path.Combine(app.Environment.ContentRootPath, "data");
if (!Directory.Exists(dataDir)) Directory.CreateDirectory(dataDir);
using (var scope = app.Services.CreateScope()) { var factory = scope.ServiceProvider.GetRequiredService<IDbContextFactory<AppDbContext>>(); using var db = factory.CreateDbContext(); db.Database.EnsureCreated(); }
// Use CORS **before** MapGraphQL
app.UseCors("AllowVite");
app.MapGraphQL("/graphql");
app.MapGet("/", () => Results.Redirect("/graphql"));
app.Run();