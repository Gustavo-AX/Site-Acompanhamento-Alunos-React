import type { Student } from "../types/Student";

interface Props {
  student: Student;
  isAboveAverage: boolean;
  hasLowAttendance: boolean;
}

export function StudentRow({
  student,
  isAboveAverage,
  hasLowAttendance
}: Props) {
  let background = "lightblue";

  if (isAboveAverage && hasLowAttendance) background = "#9b59b6";
  else if (isAboveAverage) background = "#2ecc71";
  else if (hasLowAttendance) background = "#e74c3c";

  return (
    <tr style={{ background }}>
      <td>{student.name}</td>
      <td>{student.average.toFixed(2)}</td>
      <td>{student.attendance}%</td>
    </tr>
  );
}
