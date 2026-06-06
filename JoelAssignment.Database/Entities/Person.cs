using System;
using System.Collections.Generic;
using System.Text;

namespace JoelAssignment.Database.Entities
{
    public class Person
    {
        public Guid Id { get; set; }
        public string Name { get; set; } = "";
        public string PhoneNumber { get; set; } = "";
        public string Email { get; set; } = "";
        public DateTime CreatedAt { get; set; }

        public List<MapDrawing> Drawings { get; set; } = new();
    }
}
