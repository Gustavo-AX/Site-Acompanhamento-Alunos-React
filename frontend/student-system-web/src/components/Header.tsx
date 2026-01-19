interface Props {
  onAddStudent: () => void;
}

export function Header({ onAddStudent }: Props) {
  return (
    <header style={{ marginBottom: 20 }}>
      <button className="add-student-btn" onClick={onAddStudent}>
        Adicionar Aluno
      </button>
    </header>
  );
}
