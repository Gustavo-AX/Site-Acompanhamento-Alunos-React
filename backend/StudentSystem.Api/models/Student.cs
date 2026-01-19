namespace StudentSystem.Api.Models
{
    public class Student
    {
        // Pode existir o mesmo nome, então vamos usar ID
        public int Id { get; set; }
        public string Name { get; set; }

        public double Nota1 { get; set; }
        public double Nota2 { get; set; }
        public double Nota3 { get; set; }
        public double Nota4 { get; set; }
        public double Nota5 { get; set; }

        public double Attendance { get; set; } // 0 à 100

        public double Average =>
            (Nota1 + Nota2 + Nota3 + Nota4 + Nota5) / 5;
    }
}