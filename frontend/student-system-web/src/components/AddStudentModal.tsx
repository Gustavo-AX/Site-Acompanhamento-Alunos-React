import { useState } from "react";
import { createStudent } from "../api/students";

interface Props {
  onClose: () => void;
}

export function AddStudentModal({ onClose }: Props) {
  const [name, setName] = useState("");
  const [nota1, setNota1] = useState(0);
  const [nota2, setNota2] = useState(0);
  const [nota3, setNota3] = useState(0);
  const [nota4, setNota4] = useState(0);
  const [nota5, setNota5] = useState(0);
  const [attendance, setAttendance] = useState(0);

  async function handleSubmit() {
    try {
      await createStudent({
        name,
        nota1,
        nota2,
        nota3,
        nota4,
        nota5,
        attendance
      });

      onClose();
      window.location.reload();
    } catch (error: any) {
      alert(`Erro ao cadastrar aluno: ${error}`);

      if (error.response) {
        //alert(`Status: ${error.response.status}`);
        alert(`${error.response.data}`);
      } else {
        alert(`Erro inesperado: ${error.message}`);
      }
    }
  }


  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Novo Aluno</h2>

        <input placeholder="Nome" value={name} onChange={e => setName(e.target.value)} />

        <input type="number" placeholder="Nota 1" onChange={e => setNota1(+e.target.value)} />
        <input type="number" placeholder="Nota 2" onChange={e => setNota2(+e.target.value)} />
        <input type="number" placeholder="Nota 3" onChange={e => setNota3(+e.target.value)} />
        <input type="number" placeholder="Nota 4" onChange={e => setNota4(+e.target.value)} />
        <input type="number" placeholder="Nota 5" onChange={e => setNota5(+e.target.value)} />

        <input
          type="number"
          placeholder="Frequência (%)"
          onChange={e => setAttendance(+e.target.value)}
        />

        <div className="actions">
          <button onClick={handleSubmit}>Salvar</button>
          <button onClick={onClose}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}
