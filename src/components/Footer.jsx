
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h2>Nota Certa</h2>
          <p>
            Organize suas notas, acompanhe seu desempenho
            e fique mais perto da aprovação.
          </p>
        </div>

        <div className="footer-links">
          <a
            href="https://gabrill08.github.io/Site-Pessoal/"
            target="_blank"
            rel="noreferrer"
          >
            Meu site pessoal
          </a>

          <a href="#calculadora">Voltar à calculadora</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Nota Certa. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
