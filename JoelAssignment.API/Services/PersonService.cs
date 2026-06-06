using JoelAssignment.Database;
using JoelAssignment.Database.Entities;
using JoelAssignment.DTO;
using Microsoft.EntityFrameworkCore;

namespace JoelAssignment.API.Services
{
    public class PersonService
    {
        private readonly AppDbContext _db;

        public PersonService(AppDbContext db)
        {
            _db = db;
        }

        public async Task<PersonDto> CreateAsync(CreatePersonDto dto)
        {
            var person = new Person
            {
                Id = Guid.NewGuid(),
                Name = dto.Name,
                PhoneNumber = dto.PhoneNumber,
                Email = dto.Email,
                CreatedAt = DateTime.UtcNow
            };

            if (dto.Drawing != null)
            {
                person.Drawings.Add(new MapDrawing
                {
                    Id = Guid.NewGuid(),
                    ShapeType = dto.Drawing.ShapeType,
                    GeometryJson = dto.Drawing.GeometryJson,
                    CreatedAt = DateTime.UtcNow
                });
            }

            _db.Persons.Add(person);
            await _db.SaveChangesAsync();
            return MapToDto(person);
        }

        public async Task<List<PersonDto>> GetAllAsync()
        {
            var people = await _db.Persons.Include(p => p.Drawings).ToListAsync();
            return people.Select(MapToDto).ToList();
        }

        public async Task<PersonDto?> GetByIdAsync(Guid id)
        {
            var person = await _db.Persons
                .Include(p => p.Drawings)
                .FirstOrDefaultAsync(p => p.Id == id);
            return person == null ? null : MapToDto(person);
        }

        public async Task<bool> DeleteAsync(Guid id)
        {
            var person = await _db.Persons
                .Include(p => p.Drawings)
                .FirstOrDefaultAsync(p => p.Id == id);

            if (person == null) return false;

            _db.Persons.Remove(person);
            await _db.SaveChangesAsync();
            return true;
        }

        private PersonDto MapToDto(Person person)
        {
            var drawing = person.Drawings.FirstOrDefault();
            return new PersonDto
            {
                Id = person.Id,
                Name = person.Name,
                PhoneNumber = person.PhoneNumber,
                Email = person.Email,
                CreatedAt = person.CreatedAt,
                Drawing = drawing == null ? null : new DrawingDto
                {
                    Id = drawing.Id,
                    ShapeType = drawing.ShapeType,
                    GeometryJson = drawing.GeometryJson,
                    CreatedAt = drawing.CreatedAt
                }
            };
        }
    }
}