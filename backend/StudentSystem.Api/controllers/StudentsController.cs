using Microsoft.AspNetCore.Mvc;
using StudentSystem.Api.Models;

namespace StudentSystem.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StudentsController : ControllerBase
    {
        // Lista de estudantes:
        private static readonly List<Student> Students = new();
        private static int _nextId = 1;

        // POST: api/students]
        // Cadastrar um estudante
        [HttpPost]
        public IActionResult CreateStudent(Student student)
        {
            // Validações básicas
            if (student.Attendance < 0 || student.Attendance > 100)
                return BadRequest("A frequência deve estar entre 0 e 100.");

            if (
                student.Nota1 < 0
                || student.Nota1 > 10
                || student.Nota2 < 0
                || student.Nota2 > 10
                || student.Nota3 < 0
                || student.Nota3 > 10
                || student.Nota4 < 0
                || student.Nota4 > 10
                || student.Nota5 < 0
                || student.Nota5 > 10
            )
                return BadRequest("As notas devem estar entre 0 e 10.");

            student.Id = _nextId++;
            Students.Add(student);

            return CreatedAtAction(nameof(GetStudents), student);
        }

        // GET: api/students
        // Retorna estudantes
        [HttpGet]
        public IActionResult GetStudents()
        {
            var result = Students.Select(s => new
            {
                s.Name,
                Average = s.Average,
                Attendance = s.Attendance,
            });

            return Ok(result);
        }

        // GET: api/students/class-average
        // Retorna a média de cada disciplina
        [HttpGet("class-average")]
        public IActionResult GetClassAverage()
        {
            if (!Students.Any())
                return Ok(
                    new
                    {
                        nota1 = 0.0,
                        nota2 = 0.0,
                        nota3 = 0.0,
                        nota4 = 0.0,
                        nota5 = 0.0,
                    }
                );

            var result = new
            {
                nota1 = Students.Average(s => s.Nota1),
                nota2 = Students.Average(s => s.Nota2),
                nota3 = Students.Average(s => s.Nota3),
                nota4 = Students.Average(s => s.Nota4),
                nota5 = Students.Average(s => s.Nota5),
            };

            return Ok(result);
        }

        // GET: api/students/above-average
        // Retorna uma lista com os estudantes acima da média

        [HttpGet("above-average")]
        public IActionResult GetStudentsAboveAverage()
        {
            if (!Students.Any())
                return Ok(new List<object>());

            var classAverage = Students.Average(s => s.Average);

            var result = Students
                .Where(s => s.Average > classAverage)
                .Select(s => new { s.Name, Average = s.Average })
                .ToList();

            return Ok(result);
        }

        // GET: api/students/low-attendance
        // Retorna os que faltam muito

        [HttpGet("low-attendance")]
        public IActionResult GetStudentsWithLowAttendance()
        {
            var result = Students
                .Where(s => s.Attendance < 75)
                .Select(s => new { s.Name, Attendance = s.Attendance })
                .ToList();

            return Ok(result);
        }
    }
}
