import { useEffect, useState } from "react";
import { getStudents, getAboveAverage, getLowAttendance } from "./api/students";
import type { Student } from "./types/Student";
import { Header } from "./components/Header";
import { Legend } from "./components/Legend";
import { StudentsTable } from "./components/StudentsTable";
import { AddStudentModal } from "./components/AddStudentModal";

import { getClassAverage } from "./api/students";
import type { ClassAverage } from "./types/ClassAverage";
import { ClassAverageTable } from "./components/ClassAverageTable";


function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [aboveAverage, setAboveAverage] = useState<string[]>([]);
  const [lowAttendance, setLowAttendance] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [classAverage, setClassAverage] = useState<ClassAverage | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const studentsRes = await getStudents();
        const aboveRes = await getAboveAverage();
        const lowRes = await getLowAttendance();
        const classAverageRes = await getClassAverage();

        setStudents(studentsRes.data ?? []);
        setAboveAverage(aboveRes.data.map((s: any) => s.name));
        setLowAttendance(lowRes.data.map((s: any) => s.name));
        setClassAverage(classAverageRes.data);
      } catch (error) {
        console.error("Erro ao carregar dados", error);
      }
    }

    loadData();
  }, []);

  return (
    <div className="app-container">
      {/* parte esquerda da tela*/}
      <div className="left-panel">
        <Header onAddStudent={() => setIsModalOpen(true)} />
        <Legend />
      </div>

      {/* parte direita da tela */}
      <div className="right-panel">
        <StudentsTable
          students={students}
          aboveAverageNames={aboveAverage}
          lowAttendanceNames={lowAttendance}
        />

        {classAverage && (
          <ClassAverageTable averages={classAverage} />
        )}
      </div>

      {isModalOpen && (
        <AddStudentModal onClose={() => setIsModalOpen(false)} />
      )}
    </div>
  );
}

export default App;
