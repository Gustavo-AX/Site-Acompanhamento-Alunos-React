import type { ClassAverage } from "../types/ClassAverage";

interface Props {
  averages: ClassAverage;
}

export function ClassAverageTable({ averages }: Props) {
  return (
    <div className="class-average-container">
      <table className="class-average-table">
        <thead>
          <tr>
            <th>Média Matéria 1</th>
            <th>Média Matéria 2</th>
            <th>Média Matéria 3</th>
            <th>Média Matéria 4</th>
            <th>Média Matéria 5</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{averages.nota1.toFixed(2)}</td>
            <td>{averages.nota2.toFixed(2)}</td>
            <td>{averages.nota3.toFixed(2)}</td>
            <td>{averages.nota4.toFixed(2)}</td>
            <td>{averages.nota5.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
