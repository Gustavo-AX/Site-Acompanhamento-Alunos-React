import type { Student } from "../types/Student";
import { StudentRow } from "./StudentRow";

interface Props {
  students: Student[];
  aboveAverageNames: string[];
  lowAttendanceNames: string[];
}

export function StudentsTable({
  students,
  aboveAverageNames,
  lowAttendanceNames
}: Props) {
  return (
    <table border={1}>
      <thead>
        <tr>
          <th>Aluno</th>
          <th>Média</th>
          <th>Frequência</th>
        </tr>
      </thead>
      <tbody>
        {students.map(s => (
          <StudentRow
            key={s.name}
            student={s}
            isAboveAverage={aboveAverageNames.includes(s.name)}
            hasLowAttendance={lowAttendanceNames.includes(s.name)}
          />
        ))}
      </tbody>
    </table>
  );
}
