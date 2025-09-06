using System;
using System.ComponentModel.DataAnnotations;

namespace TaskGraphql.Models
{
    public enum TaskStatus { Pending, Completed }

    public class TaskItem
    {
        [Key]
        public Guid Id { get; set; }
        [Required]
        public string Title { get; set; } = null!;
        public string? Description { get; set; }
        public TaskStatus Status { get; set; } = TaskStatus.Pending;
    }
}