
function About() {
  return (
    <section className="about-section" id="sobre">
      <div className="about-image">
        <img
          src={`${import.meta.env.BASE_URL}assets/minha-foto.jpg`}
          alt="Foto da desenvolvedora do Nota Certa"
        />
      </div>

      <div className="about-content">
        <span className="eyebrow">SOBRE O PROJETO</span>

        <h2>Olá! Seja bem-vindo ao Nota Certa.</h2>

        <p>
          Sou estudante de Engenharia de Software e desenvolvi
          o Nota Certa para ajudar estudantes a acompanhar suas
          notas e planejar melhor seu desempenho acadêmico.
        </p>

        <p>
          A ferramenta permite calcular médias, descobrir
          quanto é necessário tirar nas próximas avaliações
          e acompanhar os cálculos realizados.
        </p>

        <a
          href="https://gabrill08.github.io/Site-Pessoal/"
          target="_blank"
          rel="noreferrer"
        >
          Conheça meu site pessoal
        </a>
      </div>
    </section>
  );
}

export default About;
