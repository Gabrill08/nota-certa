
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow">
          FERRAMENTA GRATUITA PARA ESTUDANTES
        </span>

        <h1>
          Suas notas sob controle.
          <br />
          Seus objetivos mais perto.
        </h1>

        <p>
          Acompanhe suas notas, descubra quanto precisa tirar
          nas próximas avaliações e fique mais perto da sua aprovação.
        </p>

        <a href="#calculadora" className="btn btn-primary">
          Calcular minhas notas
        </a>
      </div>

      <div className="hero-card">
        <span className="hero-card-label">Sua média atual</span>
        <strong>8,5</strong>
        <span className="hero-card-status">Você está no caminho certo!</span>
      </div>
    </section>
  );
}

export default Hero;
