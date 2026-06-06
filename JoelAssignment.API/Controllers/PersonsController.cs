using JoelAssignment.API.Services;
using JoelAssignment.DTO;
using Microsoft.AspNetCore.Mvc;

namespace JoelAssignment.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]   // → /api/persons
    public class PersonsController : ControllerBase
    {
        private readonly PersonService _service;

        public PersonsController(PersonService service)
        {
            _service = service;
        }

        // POST /api/persons  → save person + drawing
        [HttpPost]
        public async Task<ActionResult<PersonDto>> Create(CreatePersonDto dto)
        {
            var created = await _service.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
        }

        // GET /api/persons  → all records
        [HttpGet]
        public async Task<ActionResult<List<PersonDto>>> GetAll()
        {
            return await _service.GetAllAsync();
        }

        // GET /api/persons/{id}  → one record
        [HttpGet("{id}")]
        public async Task<ActionResult<PersonDto>> GetById(Guid id)
        {
            var person = await _service.GetByIdAsync(id);
            if (person == null) return NotFound();
            return person;
        }
        // DELETE /api/persons/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var deleted = await _service.DeleteAsync(id);
            if (!deleted) return NotFound();
            return NoContent();
        }
    }
}
