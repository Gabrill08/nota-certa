
function Result({ result }) {
  if (!result) return null;

  return (
    <section className="result-section" aria-live="polite">
      <span className="eyebrow">RESULTADO</span>
      <h2>{result.subject}</h2>

      <div className="result-card">
        <p>Sua média atual</p>
        <strong>{result.average.toFixed(2).replace(".", ",")}</strong>

        <p>Média desejada: {result.target.toFixed(2).replace(".", ",")}</p>

        <p>{result.message}</p>

        {result.needed !== null && (
          <p>
            Média necessária nas avaliações restantes:{" "}
            <strong>{result.needed.toFixed(2).replace(".", ",")}</strong>
          </p>
        )}
      </div>
    </section>
  );
}

export default Result;
