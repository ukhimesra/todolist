using HotChocolate;
using TaskGraphql.Data;
using TaskGraphql.Models;
using Microsoft.EntityFrameworkCore;
using System;
using System.Threading.Tasks;

namespace TaskGraphql.GraphQL
{
    public class Mutation
    {
        [UseDbContext(typeof(AppDbContext))]
        public async Task<TaskItem> CreateTaskAsync(CreateTaskInput input, [ScopedService] AppDbContext context)
        {
            var task = new TaskItem { Id = Guid.NewGuid(), Title = input.Title, Description = input.Description, Status = TaskGraphql.Models.TaskStatus.Pending };
            context.Tasks.Add(task);
            await context.SaveChangesAsync();
            return task;
        }

        [UseDbContext(typeof(AppDbContext))]
        public async Task<TaskItem?> UpdateTaskStatusAsync(UpdateTaskStatusInput input, [ScopedService] AppDbContext context)
        {
            var task = await context.Tasks.FirstOrDefaultAsync(t => t.Id == input.Id);
            if (task == null) return null;
            task.Status = input.Status;
            await context.SaveChangesAsync();
            return task;
        }
    }

    public record CreateTaskInput(string Title, string? Description);
    public record UpdateTaskStatusInput(Guid Id, TaskGraphql.Models.TaskStatus Status);
}