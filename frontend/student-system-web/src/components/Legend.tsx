export function Legend() {
  return (
    <div className="legend">
      <div className="legend-item">
        <div className="legend-cell above-average">
          Acima da média
        </div>
      </div>

      <div className="legend-item">
        <div className="legend-cell low-attendance">
          Frequência abaixo
        </div>
      </div>

      <div className="legend-item">
        <div className="legend-cell both">
          Acima da média + Frequência abaixo
        </div>
      </div>

      <div className="legend-item">
        <div className="legend-cell no-label">
          Aluno sem rótulo
        </div>
      </div>
    </div>
  );
}
