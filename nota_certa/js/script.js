const form = document.querySelector("#grade-form");
const errorMessage = document.querySelector("#form-error");
const emptyResult = document.querySelector("#empty-result");
const calculatedResult = document.querySelector("#calculated-result");
const historyList = document.querySelector("#history-list");

const STORAGE_KEY = "notaCertaHistorico";
let lastCalculation = null;

document.querySelector("#year").textContent = new Date().getFullYear();

function readGrades() {
  return ["grade1", "grade2", "grade3"]
    .map((id) => document.querySelector(`#${id}`).value.trim())
    .filter((value) => value !== "")
    .map(Number);
}

function formatGrade(value) {
  return value.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 2
  });
}

function calculateResult(grades, target) {
  const totalGrades = 3;
  const sum = grades.reduce((total, grade) => total + grade, 0);
  const average = grades.length ? sum / grades.length : 0;
  const remaining = totalGrades - grades.length;
  const neededAverage = remaining > 0
    ? (target * totalGrades - sum) / remaining
    : null;

  return { average, remaining, neededAverage, totalGrades };
}

function showResult(subject, target, grades, result) {
  emptyResult.hidden = true;
  calculatedResult.hidden = false;

  document.querySelector("#result-subject").textContent = subject;
  document.querySelector("#average").textContent = formatGrade(result.average);
  document.querySelector("#result-target").textContent = formatGrade(target);
  document.querySelector("#grades-count").textContent = `${grades.length} de 3`;

  const progress = Math.max(0, Math.min(100, (result.average / 10) * 100));
  document.querySelector("#progress-fill").style.width = `${progress}%`;

  let message = "";
  let neededText = "—";

  if (result.remaining === 0) {
    if (result.average >= target) {
      message = "Você alcançou a média desejada. Parabéns!";
    } else {
      message = `Sua média ficou ${formatGrade(target - result.average)} ponto(s) abaixo da meta.`;
    }
  } else if (result.neededAverage > 10) {
    message = "Com as notas informadas, não é possível alcançar essa meta apenas com as avaliações restantes.";
    neededText = "Acima de 10";
  } else if (result.neededAverage <= 0) {
    message = "Você já atingiu sua meta com as notas informadas!";
    neededText = "0,0 ou mais";
  } else {
    message = `Você precisa de média ${formatGrade(result.neededAverage)} nas ${result.remaining} avaliação(ões) restante(s).`;
    neededText = formatGrade(result.neededAverage);
  }

  document.querySelector("#result-message").textContent = message;
  document.querySelector("#needed-average").textContent = neededText;
}

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (error) {
    console.error("Não foi possível ler o histórico:", error);
    return [];
  }
}

function saveHistory(item) {
  const history = getHistory();
  history.unshift(item);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(0, 12)));
  renderHistory();
}

function renderHistory() {
  const history = getHistory();
  historyList.replaceChildren();

  if (history.length === 0) {
    const empty = document.createElement("div");
    empty.className = "history-empty";
    empty.textContent = "Ainda não há cálculos salvos. Faça seu primeiro cálculo!";
    historyList.append(empty);
    return;
  }

  history.forEach((item, index) => {
    const row = document.createElement("article");
    row.className = "history-item";

    const info = document.createElement("div");
    const name = document.createElement("div");
    name.className = "history-name";
    name.textContent = item.subject;

    const meta = document.createElement("div");
    meta.className = "history-meta";
    meta.textContent = `${item.date} · Meta: ${formatGrade(item.target)}`;

    info.append(name, meta);

    const grade = document.createElement("strong");
    grade.className = "history-grade";
    grade.textContent = formatGrade(item.average);

    const remove = document.createElement("button");
    remove.className = "history-delete";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Excluir cálculo de ${item.subject}`);
    remove.addEventListener("click", () => removeHistoryItem(index));

    row.append(info, grade, remove);
    historyList.append(row);
  });
}

function removeHistoryItem(index) {
  const history = getHistory();
  history.splice(index, 1);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  renderHistory();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorMessage.textContent = "";

  const subject = document.querySelector("#subject").value.trim();
  const target = Number(document.querySelector("#target").value);
  const grades = readGrades();

  if (!subject) {
    errorMessage.textContent = "Informe o nome da disciplina.";
    return;
  }
  if (!Number.isFinite(target) || target < 0 || target > 10) {
    errorMessage.textContent = "A média desejada deve estar entre 0 e 10.";
    return;
  }
  if (grades.length === 0) {
    errorMessage.textContent = "Informe pelo menos uma nota para calcular.";
    return;
  }
  if (grades.some((grade) => !Number.isFinite(grade) || grade < 0 || grade > 10)) {
    errorMessage.textContent = "Todas as notas devem estar entre 0 e 10.";
    return;
  }

  const result = calculateResult(grades, target);
  showResult(subject, target, grades, result);

  lastCalculation = {
    subject,
    target,
    grades,
    average: result.average,
    remaining: result.remaining,
    neededAverage: result.neededAverage
  };

  saveHistory({
    subject,
    target,
    average: result.average,
    date: new Date().toLocaleDateString("pt-BR")
  });
});

form.addEventListener("reset", () => {
  errorMessage.textContent = "";
  lastCalculation = null;
  calculatedResult.hidden = true;
  emptyResult.hidden = false;
});

document.querySelector("#clear-history").addEventListener("click", () => {
  if (getHistory().length === 0) return;
  const confirmed = window.confirm("Deseja apagar todo o histórico deste navegador?");
  if (confirmed) {
    localStorage.removeItem(STORAGE_KEY);
    renderHistory();
  }
});

function buildShareText() {
  if (!lastCalculation) return "";
  const { subject, average, target, remaining, neededAverage } = lastCalculation;
  const needed = remaining === 0
    ? "Todas as avaliações foram informadas."
    : `Média necessária nas avaliações restantes: ${neededAverage > 10 ? "acima de 10" : formatGrade(Math.max(0, neededAverage))}.`;
  return `Nota Certa — ${subject}\nMédia atual: ${formatGrade(average)}\nMeta: ${formatGrade(target)}\n${needed}`;
}

document.querySelector("#copy-result").addEventListener("click", async () => {
  if (!lastCalculation) return;
  const button = document.querySelector("#copy-result");
  try {
    await navigator.clipboard.writeText(buildShareText());
    button.textContent = "Copiado!";
  } catch (error) {
    button.textContent = "Cópia indisponível";
  }
  window.setTimeout(() => { button.textContent = "Copiar resultado"; }, 1800);
});

document.querySelector("#share-result").addEventListener("click", async () => {
  if (!lastCalculation) return;
  const text = buildShareText();
  if (navigator.share) {
    try {
      await navigator.share({ title: "Meu resultado — Nota Certa", text });
    } catch (error) {
      if (error.name !== "AbortError") console.error("Falha ao compartilhar:", error);
    }
  } else {
    try {
      await navigator.clipboard.writeText(text);
      window.alert("Seu navegador não oferece compartilhamento direto. O resultado foi copiado.");
    } catch (error) {
      window.alert("O compartilhamento não está disponível neste navegador.");
    }
  }
});

renderHistory();
