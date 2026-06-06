using System;
using System.Collections.Generic;
using System.Text;

namespace JoelAssignment.DTO
{
    public class PersonDto
    {
        public Guid Id { get; set; }
        public string Name { get; set; } = "";
        public string PhoneNumber { get; set; } = "";
        public string Email { get; set; } = "";
        public DateTime CreatedAt { get; set; }

        public DrawingDto? Drawing { get; set; }
    }

    public class DrawingDto
    {
        public Guid Id { get; set; }
        public string ShapeType { get; set; } = "";
        public string GeometryJson { get; set; } = "";
        public DateTime CreatedAt { get; set; }
    }
}
