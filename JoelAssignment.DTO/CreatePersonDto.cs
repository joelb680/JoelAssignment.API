using System;
using System.Collections.Generic;
using System.Text;

using System.ComponentModel.DataAnnotations;

namespace JoelAssignment.DTO
{
    public class CreatePersonDto
    {
        [Required(ErrorMessage = "Full name is required.")]
        public string Name { get; set; } = "";

        [Required(ErrorMessage = "Phone number is required.")]
        [RegularExpression(@"^\d{10}$", ErrorMessage = "Phone number must be exactly 10 digits.")]
        public string PhoneNumber { get; set; } = "";

        [Required(ErrorMessage = "Email address is required.")]
        [EmailAddress(ErrorMessage = "Please enter a valid email address.")]
        [RegularExpression(@"^[^@\s]+@[^@\s]+\.[^@\s]+$",
            ErrorMessage = "Please enter a valid email address (e.g. name@example.com).")]
        public string Email { get; set; } = "";

        public CreateDrawingDto? Drawing { get; set; }
    }

    public class CreateDrawingDto
    {
        public string ShapeType { get; set; } = "";
        public string GeometryJson { get; set; } = "";
    }
}