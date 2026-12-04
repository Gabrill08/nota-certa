
import { useEffect, useState } from "react";

import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Calculator from "./components/Calculator";
import History from "./components/History";
import About from "./components/About";


function App() {
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("notaCertaHistorico")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("notaCertaHistorico", JSON.stringify(history));
  }, [history]);

  function deleteHistoryItem(id) {
    setHistory((previous) => previous.filter((item) => item.id !== id));
  }

  function clearHistory() {
    if (window.confirm("Deseja realmente apagar todo o histórico?")) {
      setHistory([]);
    }
  }

  return (
    <>
      <Header />
      <Hero />

      <Calculator
        onSave={(calculation) => {
          setHistory((previous) => [calculation, ...previous].slice(0, 12));
        }}
      />

      <History
        history={history}
        onDelete={deleteHistoryItem}
        onClear={clearHistory}
      />

      <About />
      <Footer />
    </>
  );
}

export default App;
