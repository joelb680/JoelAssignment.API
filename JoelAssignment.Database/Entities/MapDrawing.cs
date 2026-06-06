using System;
using System.Collections.Generic;
using System.Text;

namespace JoelAssignment.Database.Entities
{
    public class MapDrawing
    {
        public Guid Id { get; set; }
        public Guid PersonId { get; set; }          // foreign key → Person
        public string ShapeType { get; set; } = ""; // "Polygon", "Rectangle", "Circle"
        public string GeometryJson { get; set; } = ""; // shape coordinates as JSON text
        public DateTime CreatedAt { get; set; }

        public Person? Person { get; set; }          // navigation back to owner
    }
}
