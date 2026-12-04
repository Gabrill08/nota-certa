
function History({ history, onDelete, onClear }) {
  return (
    <section className="history-section" id="historico">
      <div className="section-heading">
        <span className="eyebrow">SEU HISTÓRICO</span>
        <h2>Cálculos anteriores</h2>
        <p>Acompanhe os resultados das suas disciplinas.</p>
      </div>

      {history.length === 0 ? (
        <p>Nenhum cálculo realizado ainda.</p>
      ) : (
        <>
          <div className="history-list">
            {history.map((item) => (
              <article className="history-item" key={item.id}>
                <div>
                  <h3>{item.subject}</h3>
                  <p>
                    Média: {item.average.toFixed(2).replace(".", ",")}
                    {" | "}
                    Meta: {item.target.toFixed(2).replace(".", ",")}
                  </p>
                  <small>{item.date}</small>
                </div>

                <button
                  type="button"
                  onClick={() => onDelete(item.id)}
                >
                  Excluir
                </button>
              </article>
            ))}
          </div>

          <button type="button" onClick={onClear}>
            Limpar histórico
          </button>
        </>
      )}
    </section>
  );
}

export default History;
