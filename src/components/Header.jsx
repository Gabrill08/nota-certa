
function Header() {
  return (
    <header className="topbar">
      <a className="brand" href="#" aria-label="Nota Certa - início">
        <span className="brand-mark">N</span>
        <span>
          nota<span className="brand-light">certa</span>
        </span>
      </a>

      <nav aria-label="Navegação principal">
        <a href="#calculadora">Calculadora</a>
        <a href="#historico">Histórico</a>
        <a href="#sobre">Sobre</a>
      </nav>
    </header>
  );
}

export default Header;
