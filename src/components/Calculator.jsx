
import { useState } from "react";
import Result from "./Result";

function Calculator({ onSave }) {
  const [subject, setSubject] = useState("");
  const [target, setTarget] = useState("7");
  const [grade1, setGrade1] = useState("");
  const [grade2, setGrade2] = useState("");
  const [grade3, setGrade3] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setResult(null);

    if (!subject.trim()) {
      setError("Informe o nome da disciplina.");
      return;
    }

    const grades = [grade1, grade2, grade3]
      .filter((grade) => grade !== "")
      .map(Number);

    const desired = Number(target);

    if (target === "" || desired < 0 || desired > 10) {
      setError("A média desejada deve estar entre 0 e 10.");
      return;
    }

    if (grades.length === 0) {
      setError("Informe pelo menos uma nota.");
      return;
    }

    if (grades.some((grade) => !Number.isFinite(grade) || grade < 0 || grade > 10)) {
      setError("Todas as notas devem estar entre 0 e 10.");
      return;
    }

    const sum = grades.reduce((total, grade) => total + grade, 0);
    const average = sum / grades.length;
    const remaining = 3 - grades.length;

    let needed = null;
    let message = "";

    if (remaining === 0) {
      message =
        average >= desired
          ? "Parabéns! Você alcançou a média desejada."
          : "Você não alcançou a média desejada.";
    } else {
      needed = (desired * 3 - sum) / remaining;

      if (needed > 10) {
        message = "A média desejada não pode mais ser alcançada.";
      } else if (needed <= 0) {
        message = "Você já alcançou a média desejada!";
      } else {
        message = `Você precisa tirar, em média, ${needed.toFixed(2).replace(".", ",")} nas avaliações restantes.`;
      }
    }

    const calculation = {
  id: Date.now(),
  subject,
  average,
  target: desired,
  needed,
  message,
  date: new Date().toLocaleDateString("pt-BR"),
};

setResult(calculation);
onSave(calculation);
  }

  return (
    <>
      <section className="calculator-section" id="calculadora">
        <div className="section-heading">
          <span className="eyebrow">CALCULADORA</span>
          <h2>Descubra sua média</h2>
          <p>Informe suas notas e sua média desejada.</p>
        </div>

        <form onSubmit={handleSubmit} className="calculator-form">
          <label>
            Nome da disciplina
            <input
              type="text"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              placeholder="Ex.: Engenharia de Software"
            />
          </label>

          <label>
            Média desejada
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={target}
              onChange={(event) => setTarget(event.target.value)}
            />
          </label>

          <label>
            Nota da avaliação 1
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={grade1}
              onChange={(event) => setGrade1(event.target.value)}
              placeholder="Deixe vazio se ainda não realizou"
            />
          </label>

          <label>
            Nota da avaliação 2
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={grade2}
              onChange={(event) => setGrade2(event.target.value)}
              placeholder="Deixe vazio se ainda não realizou"
            />
          </label>

          <label>
            Nota da avaliação 3
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={grade3}
              onChange={(event) => setGrade3(event.target.value)}
              placeholder="Deixe vazio se ainda não realizou"
            />
          </label>

          {error && <p role="alert">{error}</p>}

          <button type="submit">Calcular média</button>
        </form>
      </section>

      <Result result={result} />
    </>
  );
}

export default Calculator;

